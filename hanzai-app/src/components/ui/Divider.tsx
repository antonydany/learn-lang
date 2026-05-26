import { cn } from '@/lib/cn';

interface DividerProps {
  label?: string;
  className?: string;
  orientation?: 'horizontal' | 'vertical';
}

export function Divider({ label, className, orientation = 'horizontal' }: DividerProps) {
  if (orientation === 'vertical') {
    return <div className={cn('w-px bg-[var(--color-border)] self-stretch', className)} />;
  }
  if (label) {
    return (
      <div className={cn('flex items-center gap-3 my-4', className)}>
        <div className="flex-1 h-px bg-[var(--color-border)]" />
        <span className="text-[var(--text-xs)] text-[var(--color-text-muted)] tracking-widest uppercase">{label}</span>
        <div className="flex-1 h-px bg-[var(--color-border)]" />
      </div>
    );
  }
  return <hr className={cn('border-0 border-t border-[var(--color-border)]', className)} />;
}
