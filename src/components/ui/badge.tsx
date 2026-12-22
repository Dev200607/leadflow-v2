import * as React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'secondary' | 'success' | 'warning' | 'destructive' | 'outline' | 'premium';
  size?: 'sm' | 'md' | 'lg';
  dot?: boolean;
}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant = 'default', size = 'md', dot, children, ...props }, ref) => {
    const variants = {
      default: 'bg-primary/10 text-primary dark:bg-primary/20 border border-primary/20',
      secondary: 'bg-secondary text-secondary-foreground border border-border',
      success: 'bg-green-500/10 text-green-600 dark:bg-green-500/20 dark:text-green-400 border border-green-500/20',
      warning: 'bg-yellow-500/10 text-yellow-600 dark:bg-yellow-500/20 dark:text-yellow-400 border border-yellow-500/20',
      destructive: 'bg-red-500/10 text-red-600 dark:bg-red-500/20 dark:text-red-400 border border-red-500/20',
      outline: 'border-border bg-transparent',
      premium: 'bg-gradient-to-r from-primary/10 to-purple-500/10 text-primary dark:from-primary/20 dark:to-purple-500/20 border border-primary/20',
    };

    const sizes = {
      sm: 'px-2 py-0.5 text-[11px] gap-1',
      md: 'px-2.5 py-1 text-xs gap-1.5',
      lg: 'px-3 py-1.5 text-sm gap-2',
    };

    return (
      <div
        ref={ref}
        className={cn(
          'inline-flex items-center font-medium rounded-full border',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {dot && <span className="relative flex h-1.5 w-1.5 rounded-full bg-current" />}
        {children}
      </div>
    );
  }
);
Badge.displayName = 'Badge';

export { Badge };