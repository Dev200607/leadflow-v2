import * as React from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'destructive' | 'success';
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'icon';
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', loading, disabled, children, icon, iconPosition = 'left', fullWidth, ...props }, ref) => {
    const baseStyles = 'relative inline-flex items-center justify-center gap-2 font-semibold transition-all duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-40 active:scale-[0.98] btn-3d';

    const variants = {
      primary: 'rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/30 hover:bg-primary-hover hover:shadow-xl hover:shadow-primary/40 active:bg-primary-active',
      secondary: 'rounded-xl bg-secondary text-secondary-foreground border border-border hover:bg-accent hover:border-border-strong shadow-sm hover:shadow-md',
      ghost: 'rounded-xl text-muted-foreground hover:text-foreground hover:bg-accent',
      outline: 'rounded-xl border border-border bg-transparent hover:bg-accent hover:border-border-strong',
      destructive: 'rounded-xl bg-destructive text-destructive-foreground shadow-lg shadow-destructive/30 hover:shadow-xl hover:shadow-destructive/40 active:bg-red-600',
      success: 'rounded-xl bg-success text-white shadow-lg shadow-success/30 hover:shadow-xl hover:shadow-success/40 active:bg-green-600',
    };

    const sizes = {
      sm: 'rounded-lg px-3 py-1.5 text-xs gap-1.5',
      md: 'rounded-xl px-5 py-2.5 text-sm gap-2',
      lg: 'rounded-xl px-7 py-3.5 text-base gap-2',
      xl: 'rounded-2xl px-8 py-4 text-lg gap-2.5',
      icon: 'rounded-xl p-2.5',
    };

    const width = fullWidth ? 'w-full' : '';

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], width, className)}
        disabled={disabled || loading}
        aria-busy={loading}
        {...props}
      >
        {loading ? (
          <svg className="h-4 w-4 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        ) : icon && iconPosition === 'left' ? (
          <span className="flex items-center" aria-hidden="true">{icon}</span>
        ) : null}
        <span>{children}</span>
        {!loading && icon && iconPosition === 'right' && <span className="flex items-center" aria-hidden="true">{icon}</span>}
      </button>
    );
  }
);
Button.displayName = 'Button';

export { Button };