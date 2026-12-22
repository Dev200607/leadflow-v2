import * as React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'secondary' | 'success' | 'warning' | 'destructive' | 'outline' | 'premium' | 'info';
  size?: 'sm' | 'md' | 'lg';
  dot?: boolean;
  pulse?: boolean;
}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant = 'default', size = 'md', dot, pulse, children, ...props }, ref) => {
    const variants = {
      default: 'bg-primary/15 text-primary border border-primary/20',
      secondary: 'bg-secondary text-secondary-foreground border border-border',
      success: 'bg-success/15 text-success border border-success/20',
      warning: 'bg-warning/15 text-warning border border-warning/20',
      destructive: 'bg-destructive/15 text-destructive border border-destructive/20',
      outline: 'bg-transparent border border-border-strong',
      premium: 'bg-gradient-to-r from-primary/15 to-violet-500/15 text-primary border border-primary/20',
      info: 'bg-info/15 text-info border border-info/20',
    };

    const sizes = {
      sm: 'px-2 py-0.5 text-[11px] gap-1',
      md: 'px-2.5 py-1 text-xs gap-1.5',
      lg: 'px-3 py-1.5 text-sm gap-2',
    };

    const pulseStyle = pulse ? 'animate-pulse-glow' : '';

    return (
      <div
        ref={ref}
        className={cn(
          'inline-flex items-center font-medium rounded-full border transition-all duration-200',
          variants[variant],
          sizes[size],
          pulseStyle,
          className
        )}
        {...props}
      >
        {dot && <span className={cn('relative flex h-1.5 w-1.5 rounded-full bg-current', pulse && 'animate-pulse')} />}
        {children}
      </div>
    );
  }
);
Badge.displayName = 'Badge';

export { Badge };