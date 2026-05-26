import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/cn';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  fullWidth?: boolean;
}

const variantClasses = {
  primary: [
    'bg-[var(--color-accent)] text-white',
    'hover:bg-[var(--color-accent-hover)]',
    'active:scale-[0.98]',
    'shadow-[var(--shadow-accent)]',
    'focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2',
    'focus-visible:ring-offset-[var(--color-bg-base)]',
  ],
  secondary: [
    'bg-[var(--color-bg-subtle)] text-[var(--color-text-primary)]',
    'border border-[var(--color-border)]',
    'hover:border-[var(--color-border-strong)] hover:bg-[var(--color-bg-elevated)]',
    'active:scale-[0.98]',
  ],
  ghost: [
    'bg-transparent text-[var(--color-text-secondary)]',
    'hover:bg-[var(--color-bg-subtle)] hover:text-[var(--color-text-primary)]',
    'active:scale-[0.98]',
  ],
  danger: [
    'bg-[var(--color-error)] text-white',
    'hover:opacity-90',
    'active:scale-[0.98]',
  ],
};

const sizeClasses = {
  sm: 'h-8  px-3  text-[var(--text-sm)]  rounded-[var(--radius-md)] gap-1.5',
  md: 'h-10 px-4  text-[var(--text-base)] rounded-[var(--radius-md)] gap-2',
  lg: 'h-12 px-6  text-[var(--text-md)]  rounded-[var(--radius-lg)] gap-2',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', loading, fullWidth, disabled, children, className, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          'inline-flex items-center justify-center font-medium',
          'transition-all duration-[var(--duration-fast)]',
          'outline-none select-none',
          'disabled:opacity-40 disabled:pointer-events-none',
          variantClasses[variant],
          sizeClasses[size],
          fullWidth && 'w-full',
          className,
        )}
        {...props}
      >
        {loading ? (
          <Loader2 className="animate-spin" size={size === 'sm' ? 14 : 16} />
        ) : null}
        {children}
      </button>
    );
  }
);
Button.displayName = 'Button';
