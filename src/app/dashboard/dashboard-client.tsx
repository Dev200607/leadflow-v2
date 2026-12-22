'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Lead } from '@/lib/types';
import { StatsCards } from '@/components/stats-cards';
import { LeadsTable } from '@/components/leads-table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/components/auth-provider';
import { Loader2, LogOut, BarChart3, Users } from 'lucide-react';

export function DashboardClient() {
  const { user, session, loading: authLoading, signOut } = useAuth();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    if (!session) return;

    const fetchInitialData = async () => {
      setLoading(true);
      try {
        const { data, error, count } = await supabase
          .from('leads')
          .select('*', { count: 'exact' })
          .order('created_at', { ascending: false })
          .limit(25);

        if (error) throw error;

        setLeads(data || []);
        setTotal(count || 0);
      } catch (error) {
        console.error('Failed to fetch leads:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchInitialData();

    // Subscribe to realtime updates
    const channel = supabase
      .channel('leads-changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'leads' },
        () => {
          fetchInitialData();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [session, supabase]);

  const qualifiedLeads = leads.filter((l) => l.status === 'qualified').length;
  const avgScore = leads.length > 0
    ? Math.round(leads.reduce((sum, l) => sum + l.score, 0) / leads.length)
    : 0;
  const newToday = leads.filter((l) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return new Date(l.created_at) >= today;
  }).length;

  if (authLoading || loading) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-4rem)]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Welcome back, {user?.email?.split('@')[0] || 'User'}
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={signOut}>
          <LogOut className="h-4 w-4 mr-2" />
          Sign Out
        </Button>
      </div>

      {/* Stats Cards */}
      <StatsCards
        totalLeads={total}
        qualifiedLeads={qualifiedLeads}
        avgScore={avgScore}
        newToday={newToday}
      />

      {/* Leads Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            All Leads
            <span className="text-sm font-normal text-muted-foreground">({total} total)</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <LeadsTable initialLeads={leads} initialTotal={total} />
        </CardContent>
      </Card>
    </div>
  );
}