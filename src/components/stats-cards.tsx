'use client';

import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Users, TrendingUp, Target, Clock, ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';

interface StatsCardsProps {
  totalLeads: number;
  qualifiedLeads: number;
  avgScore: number;
  newToday: number;
}

const statConfig = [
  {
    key: 'totalLeads',
    label: 'Total Leads',
    icon: Users,
    color: 'from-blue-500 to-blue-600',
    bgColor: 'bg-gradient-to-br from-blue-500/10 to-blue-600/10',
    textColor: 'text-blue-600 dark:text-blue-400',
    borderColor: 'border-blue-500/20',
  },
  {
    key: 'qualifiedLeads',
    label: 'Qualified (≥70)',
    icon: Target,
    color: 'from-emerald-500 to-emerald-600',
    bgColor: 'bg-gradient-to-br from-emerald-500/10 to-emerald-600/10',
    textColor: 'text-emerald-600 dark:text-emerald-400',
    borderColor: 'border-emerald-500/20',
  },
  {
    key: 'avgScore',
    label: 'Avg Score',
    icon: TrendingUp,
    color: 'from-purple-500 to-purple-600',
    bgColor: 'bg-gradient-to-br from-purple-500/10 to-purple-600/10',
    textColor: 'text-purple-600 dark:text-purple-400',
    borderColor: 'border-purple-500/20',
  },
  {
    key: 'newToday',
    label: 'New Today',
    icon: Clock,
    color: 'from-amber-500 to-amber-600',
    bgColor: 'bg-gradient-to-br from-amber-500/10 to-amber-600/10',
    textColor: 'text-amber-600 dark:text-amber-400',
    borderColor: 'border-amber-500/20',
  },
];

export function StatsCards({ totalLeads, qualifiedLeads, avgScore, newToday }: StatsCardsProps) {
  const values = { totalLeads, qualifiedLeads, avgScore, newToday };

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {statConfig.map((stat, index) => {
        const Icon = stat.icon;
        const value = values[stat.key as keyof typeof values];
        const displayValue = stat.key === 'avgScore' ? `${value}/100` : value.toLocaleString();

        return (
          <Card key={index} variant="glass" className="stat-card overflow-hidden animate-in stagger-1">
            <CardContent className="relative p-6">
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent dark:via-white/0" />
              <div className="relative flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                  <p className="text-3xl font-bold tracking-tight mt-1">{displayValue}</p>
                </div>
                <div className={cn('p-3.5 rounded-2xl', stat.bgColor, stat.borderColor)}>
                  <Icon className={cn('h-7 w-7', stat.textColor)} />
                </div>
              </div>
              {/* Subtle decorative element */}
              <div className="absolute bottom-0 right-0 -translate-y-1/2 translate-x-1/2 opacity-5">
                <Icon className="h-20 w-20" style={{ color: stat.color.split(' ')[0].replace('from-', '').replace('to-', '') }} />
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}