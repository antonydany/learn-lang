import { cn } from '@/lib/cn';

type BadgeVariant = 'default' | 'accent' | 'gold' | 'jade' | 'subtle';

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

const variants: Record<BadgeVariant, string> = {
  default: 'bg-[var(--color-bg-elevated)] text-[var(--color-text-secondary)] border border-[var(--color-border)]',
  accent:  'bg-[var(--color-accent-subtle)] text-[var(--color-accent)] border border-[var(--color-accent)]/20',
  gold:    'bg-[var(--color-gold-subtle)] text-[var(--color-gold)] border border-[var(--color-gold)]/20',
  jade:    'bg-[var(--color-jade-subtle)] text-[var(--color-jade)] border border-[var(--color-jade)]/20',
  subtle:  'bg-[var(--color-bg-subtle)] text-[var(--color-text-muted)]',
};

export function Badge({ variant = 'default', children, className }: BadgeProps) {
  return (
    <span className={cn(
      'inline-flex items-center h-5 px-2 rounded-[var(--radius-sm)]',
      'text-[var(--text-xs)] font-medium tracking-wide',
      variants[variant],
      className,
    )}>
      {children}
    </span>
  );
}
