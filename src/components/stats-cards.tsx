'use client';

import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Users, TrendingUp, Target, Clock, BarChart3, DollarSign } from 'lucide-react';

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
    gradient: 'from-blue-500 to-blue-600',
    bgGradient: 'from-blue-500/15 to-blue-600/15',
    borderColor: 'border-blue-500/20',
    textColor: 'text-blue-400',
  },
  {
    key: 'qualifiedLeads',
    label: 'Qualified (≥70)',
    icon: Target,
    gradient: 'from-emerald-500 to-emerald-600',
    bgGradient: 'from-emerald-500/15 to-emerald-600/15',
    borderColor: 'border-emerald-500/20',
    textColor: 'text-emerald-400',
  },
  {
    key: 'avgScore',
    label: 'Avg Score',
    icon: TrendingUp,
    gradient: 'from-violet-500 to-violet-600',
    bgGradient: 'from-violet-500/15 to-violet-600/15',
    borderColor: 'border-violet-500/20',
    textColor: 'text-violet-400',
  },
  {
    key: 'newToday',
    label: 'New Today',
    icon: Clock,
    gradient: 'from-amber-500 to-amber-600',
    bgGradient: 'from-amber-500/15 to-amber-600/15',
    borderColor: 'border-amber-500/20',
    textColor: 'text-amber-400',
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
          <Card key={index} variant="glass" hover className="relative overflow-hidden animate-in stagger-1" style={{ animationDelay: `${index * 0.05}s` }}>
            {/* Top accent line */}
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-current to-transparent opacity-30" style={{ backgroundColor: stat.textColor.replace('text-', '') }} />

            <CardContent className="relative p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                  <p className="text-3xl font-bold tracking-tight mt-1">{displayValue}</p>
                </div>
                <div className={cn('p-3.5 rounded-2xl shrink-0', stat.bgGradient, stat.borderColor)}>
                  <Icon className={cn('h-7 w-7', stat.textColor)} />
                </div>
              </div>

              {/* Subtle background pattern */}
              <div className="absolute bottom-0 right-0 -translate-y-1/2 translate-x-1/2 opacity-5 pointer-events-none">
                <Icon className="h-24 w-24" style={{ color: stat.gradient.split(' ')[0].replace('from-', '') }} />
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}