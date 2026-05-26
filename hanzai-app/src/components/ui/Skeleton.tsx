import { cn } from '@/lib/cn';

interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'rect' | 'circle';
}

export function Skeleton({ className, variant = 'rect' }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'animate-pulse bg-[var(--color-bg-elevated)]',
        variant === 'circle' && 'rounded-full',
        variant === 'text' && 'rounded-[var(--radius-sm)] h-4',
        variant === 'rect' && 'rounded-[var(--radius-md)]',
        className,
      )}
    />
  );
}

export function SentenceCardSkeleton() {
  return (
    <div className="p-4 rounded-[var(--radius-xl)] bg-[var(--color-bg-surface)] border border-[var(--color-border)] space-y-3">
      <Skeleton className="h-8 w-3/4" />
      <Skeleton variant="text" className="w-1/2 h-3" />
      <div className="space-y-2 pt-2">
        <Skeleton variant="text" className="w-full" />
        <Skeleton variant="text" className="w-5/6" />
        <Skeleton variant="text" className="w-4/6" />
      </div>
    </div>
  );
}
