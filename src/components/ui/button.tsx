import * as React from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'destructive';
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'icon';
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', loading, disabled, children, icon, iconPosition = 'left', ...props }, ref) => {
    const baseStyles = 'relative inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]';

    const variants = {
      primary: 'rounded-xl px-6 py-3 text-sm bg-gradient-to-r from-primary to-purple-600 text-white hover:from-primary/90 hover:to-purple-700 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30',
      secondary: 'rounded-xl px-6 py-3 text-sm bg-white dark:bg-gray-900 text-foreground border border-border hover:bg-muted/50 shadow-sm hover:shadow-md',
      ghost: 'rounded-xl px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-accent',
      outline: 'rounded-xl px-6 py-3 text-sm border-border bg-transparent hover:bg-accent',
      destructive: 'rounded-xl px-6 py-3 text-sm bg-gradient-to-r from-red-500 to-red-600 text-white hover:from-red-600 hover:to-red-700 shadow-lg shadow-red-500/25 hover:shadow-xl hover:shadow-red-500/30',
    };

    const sizes = {
      sm: 'rounded-lg px-3 py-2 text-xs gap-1.5',
      md: 'rounded-xl px-5 py-2.5 text-sm gap-2',
      lg: 'rounded-xl px-7 py-3.5 text-base gap-2',
      xl: 'rounded-2xl px-8 py-4 text-lg gap-2.5',
      icon: 'rounded-xl p-2.5',
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        disabled={disabled || loading}
        {...props}
      >
        {loading ? (
          <svg className="h-4 w-4 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        ) : icon && iconPosition === 'left' ? (
          <span className="flex items-center">{icon}</span>
        ) : null}
        <span>{children}</span>
        {!loading && icon && iconPosition === 'right' && <span className="flex items-center">{icon}</span>}
      </button>
    );
  }
);
Button.displayName = 'Button';

export { Button };