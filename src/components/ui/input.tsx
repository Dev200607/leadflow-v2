import * as React from 'react';
import { cn } from '@/lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  icon?: React.ReactNode;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, label, error, hint, icon, id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={inputId} className="mb-2 block text-sm font-medium text-foreground">
            {label}
          </label>
        )}
        <div className="relative group">
          {icon && (
            <div className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground/60 transition-opacity group-focus-within:opacity-100 group-has-[input:invalid]:opacity-100" aria-hidden="true">
              {icon}
            </div>
          )}
          <input
            type={type}
            id={inputId}
            className={cn(
              'w-full rounded-xl bg-input border border-border px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/50 transition-all duration-150',
              'hover:border-border-strong',
              'focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none focus:z-10',
              'disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-border',
              'invalid:border-destructive invalid:focus:border-destructive invalid:focus:ring-destructive/20',
              icon && 'pl-12',
              className
            )}
            ref={ref}
            {...props}
            aria-invalid={error ? 'true' : 'false'}
            aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
          />
          <div className="absolute inset-0 rounded-xl bg-gradient-to-b from-white/5 to-transparent pointer-events-none -z-10" />
        </div>
        {error && (
          <p id={`${inputId}-error`} className="mt-2 flex items-center gap-1.5 text-sm text-destructive animate-in stagger-1">
            <svg className="h-3.5 w-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
            {error}
          </p>
        )}
        {hint && !error && (
          <p id={`${inputId}-hint`} className="mt-2 text-sm text-muted-foreground/70">{hint}</p>
        )}
      </div>
    );
  }
);
Input.displayName = 'Input';

export { Input };