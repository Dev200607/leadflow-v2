'use client';

import { useState, useEffect, useCallback } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Lead, LeadStatus, LeadsResponse } from '@/lib/types';
import { formatDate, getScoreColor, getStatusColor, getInitials, cn } from '@/lib/utils';
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { Search, Filter, ChevronDown, ChevronUp, Loader2, RefreshCw, MoreVertical, ExternalLink } from 'lucide-react';

const STATUS_OPTIONS: { value: LeadStatus; label: string }[] = [
  { value: 'new', label: 'New' },
  { value: 'enriching', label: 'Enriching' },
  { value: 'enriched', label: 'Enriched' },
  { value: 'qualified', label: 'Qualified' },
  { value: 'disqualified', label: 'Disqualified' },
  { value: 'contacted', label: 'Contacted' },
];

const STATUS_COLORS: Record<LeadStatus, { variant: 'default' | 'secondary' | 'success' | 'warning' | 'destructive' | 'premium'; dot: boolean }> = {
  new: { variant: 'default', dot: true },
  enriching: { variant: 'secondary', dot: true },
  enriched: { variant: 'default', dot: false },
  qualified: { variant: 'success', dot: true },
  disqualified: { variant: 'destructive', dot: false },
  contacted: { variant: 'warning', dot: false },
};

interface LeadsTableProps {
  initialLeads?: Lead[];
  initialTotal?: number;
}

export function LeadsTable({ initialLeads = [], initialTotal = 0 }: LeadsTableProps) {
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [total, setTotal] = useState(initialTotal);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [limit] = useState(25);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sortField, setSortField] = useState<keyof Lead>('created_at');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const supabase = createClient();

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    try {
      let query = supabase
        .from('leads')
        .select('*', { count: 'exact' })
        .order(sortField, { ascending: sortOrder === 'asc' })
        .range((page - 1) * limit, page * limit - 1);

      if (search) {
        query = query.or(`email.ilike.%${search}%,first_name.ilike.%${search}%,last_name.ilike.%${search}%,company.ilike.%${search}%`);
      }

      if (statusFilter !== 'all') {
        query = query.eq('status', statusFilter);
      }

      const { data, error, count } = await query;

      if (error) throw error;

      setLeads(data || []);
      setTotal(count || 0);
    } catch (error) {
      console.error('Failed to fetch leads:', error);
    } finally {
      setLoading(false);
    }
  }, [supabase, page, limit, search, statusFilter, sortField, sortOrder]);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  // Subscribe to realtime updates
  useEffect(() => {
    const channel = supabase
      .channel('leads-changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'leads' },
        () => {
          fetchLeads();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [supabase, fetchLeads]);

  const handleSort = (field: keyof Lead) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  const SortIcon = ({ field }: { field: keyof Lead }) => {
    if (sortField !== field) return <ChevronDown className="h-4 w-4 text-muted-foreground/50" />;
    return sortOrder === 'asc' ? (
      <ChevronUp className="h-4 w-4 text-primary" />
    ) : (
      <ChevronDown className="h-4 w-4 text-primary" />
    );
  };

  const totalPages = Math.ceil(total / limit);

  if (loading && leads.length === 0) {
    return (
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Skeleton className="h-8 w-48" />
        </div>
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex items-center gap-4 p-4 rounded-xl border border-border/50 bg-muted/30">
            <Skeleton className="h-10 w-10 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </div>
            <Skeleton className="h-6 w-24" />
            <Skeleton className="h-6 w-20" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <div className="relative max-w-xs w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground/50" />
            <Input
              placeholder="Search leads..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="pl-11"
            />
          </div>
          <Select value={statusFilter} onValueChange={(v) => { setStatusFilter(v); setPage(1); }}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="All Statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              {STATUS_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Button variant="secondary" size="sm" onClick={fetchLeads} disabled={loading} icon={<RefreshCw className="h-4 w-4" />} iconPosition="left">
          Refresh
        </Button>
      </div>

      {/* Table */}
      <div className="rounded-xl border border-border/50 overflow-hidden bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="cursor-pointer select-none" onClick={() => handleSort('created_at')}>
                <div className="flex items-center gap-1.5">
                  Created <SortIcon field="created_at" />
                </div>
              </TableHead>
              <TableHead className="cursor-pointer select-none" onClick={() => handleSort('first_name')}>
                <div className="flex items-center gap-1.5">
                  Name <SortIcon field="first_name" />
                </div>
              </TableHead>
              <TableHead className="cursor-pointer select-none" onClick={() => handleSort('email')}>
                <div className="flex items-center gap-1.5">
                  Email <SortIcon field="email" />
                </div>
              </TableHead>
              <TableHead className="cursor-pointer select-none" onClick={() => handleSort('company')}>
                <div className="flex items-center gap-1.5">
                  Company <SortIcon field="company" />
                </div>
              </TableHead>
              <TableHead className="cursor-pointer select-none" onClick={() => handleSort('role')}>
                <div className="flex items-center gap-1.5">
                  Role <SortIcon field="role" />
                </div>
              </TableHead>
              <TableHead className="cursor-pointer select-none" onClick={() => handleSort('score')}>
                <div className="flex items-center gap-1.5">
                  Score <SortIcon field="score" />
                </div>
              </TableHead>
              <TableHead className="cursor-pointer select-none" onClick={() => handleSort('status')}>
                <div className="flex items-center gap-1.5">
                  Status <SortIcon field="status" />
                </div>
              </TableHead>
              <TableHead className="w-12"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {leads.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-12 text-muted-foreground">
                  <div className="flex flex-col items-center gap-3">
                    <div className="p-3 rounded-full bg-muted">
                      <Search className="h-8 w-8 text-muted-foreground/50" />
                    </div>
                    <p className="font-medium">No leads found</p>
                    <p className="text-sm">Try adjusting your filters or search term</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              leads.map((lead, rowIndex) => (
                <TableRow key={lead.id} className="animate-in" style={{ animationDelay: `${rowIndex * 0.03}s` }}>
                  <TableCell className="font-mono text-xs text-muted-foreground/80">{formatDate(lead.created_at)}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-purple-500/20 text-sm font-semibold text-primary">
                        {getInitials(lead.first_name, lead.last_name)}
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{lead.first_name} {lead.last_name}</p>
                        {lead.phone && (
                          <p className="text-xs text-muted-foreground flex items-center gap-1">
                            <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                            {lead.phone}
                          </p>
                        )}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="font-mono text-sm text-muted-foreground/80">{lead.email}</TableCell>
                  <TableCell>
                    {lead.company ? (
                      <span className="font-medium">{lead.company}</span>
                    ) : (
                      <span className="text-muted-foreground/60">—</span>
                    )}
                  </TableCell>
                  <TableCell>
                    {lead.role ? (
                      <span className="text-sm">{lead.role}</span>
                    ) : (
                      <span className="text-muted-foreground/60">—</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span className={cn('badge-premium px-3 py-1 font-mono font-semibold', getScoreColor(lead.score))}>
                        {lead.score}/100
                      </span>
                      {/* Score bar */}
                      <div className="hidden sm:block h-2 w-20 bg-muted rounded-full overflow-hidden">
                        <div
                          className={cn('h-full rounded-full transition-all duration-500', getScoreColor(lead.score).replace('bg-', 'bg-').replace('text-', ''))}
                          style={{ width: `${lead.score}%` }}
                        />
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={STATUS_COLORS[lead.status].variant}
                      dot={STATUS_COLORS[lead.status].dot}
                      size="sm"
                    >
                      {lead.status.charAt(0).toUpperCase() + lead.status.slice(1)}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" className="text-muted-foreground/60 hover:text-foreground hover:bg-accent">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            Showing <span className="font-medium text-foreground">{(page - 1) * limit + 1}</span> to{' '}
            <span className="font-medium text-foreground">{Math.min(page * limit, total)}</span> of{' '}
            <span className="font-medium text-foreground">{total}</span> leads
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              icon={<ChevronDown className="h-4 w-4" />}
              iconPosition="left"
            >
              Previous
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              icon={<ChevronDown className="h-4 w-4" />}
              iconPosition="right"
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}