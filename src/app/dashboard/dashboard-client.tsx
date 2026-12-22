'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Lead } from '@/lib/types';
import { StatsCards } from '@/components/stats-cards';
import { LeadsTable } from '@/components/leads-table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/components/auth-provider';
import { Loader2, LogOut, BarChart3, Users, Sparkles, Zap, Database, Shield, Target, TrendingUp, Globe, CheckCircle } from 'lucide-react';

const features = [
  { icon: Zap, label: 'Real-time', desc: 'Live updates via Supabase' },
  { icon: Database, label: 'Auto-enrich', desc: 'n8n workflow pipeline' },
  { icon: Shield, label: 'Smart scoring', desc: '0-100 qualification' },
  { icon: Users, label: 'Team ready', desc: 'Slack & email alerts' },
];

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
      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <Loader2 className="h-10 w-10 animate-spin text-primary" />
            <div className="absolute inset-0 rounded-full border-2 border-primary/20 animate-pulse-glow" />
          </div>
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 space-y-8 animate-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-gradient-to-br from-primary/20 to-violet-500/20 border border-primary/20">
            <BarChart3 className="h-7 w-7 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
            <p className="text-muted-foreground/70 mt-1">
              Welcome back, <span className="font-medium text-foreground">{user?.email?.split('@')[0] || 'User'}</span>
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" size="sm" onClick={signOut} icon={<LogOut className="h-4 w-4" />} iconPosition="left">
            Sign Out
          </Button>
        </div>
      </div>

      {/* Feature highlights */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 animate-in stagger-1">
        {features.map((item, i) => {
          const Icon = item.icon;
          return (
            <Card key={i} variant="glass" hover className="p-4 text-center animate-in" style={{ animationDelay: `${(i + 1) * 0.03}s` }}>
              <div className="w-fit mx-auto mb-2 p-2 rounded-xl bg-gradient-to-br from-primary/20 to-violet-500/20 border border-primary/20">
                <Icon className="h-5 w-5 text-primary" />
              </div>
              <p className="font-medium text-sm">{item.label}</p>
              <p className="text-xs text-muted-foreground/70">{item.desc}</p>
            </Card>
          );
        })}
      </div>

      {/* Stats Cards */}
      <StatsCards
        totalLeads={total}
        qualifiedLeads={qualifiedLeads}
        avgScore={avgScore}
        newToday={newToday}
      />

      {/* Leads Table */}
      <Card variant="glass">
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-gradient-to-br from-primary/20 to-violet-500/20 border border-primary/20">
                <BarChart3 className="h-5 w-5 text-primary" />
              </div>
              <div>
                <CardTitle className="text-xl">All Leads</CardTitle>
                <p className="text-sm text-muted-foreground">{total} total leads captured</p>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <LeadsTable initialLeads={leads} initialTotal={total} />
        </CardContent>
      </Card>
    </div>
  );
}