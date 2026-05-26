import { cn } from '@/lib/cn';

interface DesgloseSegment {
  segmento: string;
  significado: string;
  pinyin: string;
}

interface DesglosLineProps {
  segments: DesgloseSegment[];
  className?: string;
}

export function DesgloseLine({ segments, className }: DesglosLineProps) {
  return (
    <div className={cn('flex flex-wrap gap-x-5 gap-y-3 py-3', className)}>
      {segments.map((seg, i) => (
        <div key={i} className="flex flex-col items-center gap-0.5 min-w-0">
          <span className={cn(
            'font-["Noto_Sans_SC_Variable"] text-[var(--text-md)]',
            'text-[var(--color-text-primary)] leading-none',
          )}>
            {seg.segmento}
          </span>
          <span className={cn(
            'text-[var(--text-xs)] text-[var(--color-gold)]',
            'font-medium leading-tight',
          )}>
            {seg.pinyin}
          </span>
          <span className={cn(
            'text-[var(--text-xs)] text-[var(--color-text-muted)]',
            'text-center leading-tight max-w-[80px]',
          )}>
            {seg.significado}
          </span>
        </div>
      ))}
    </div>
  );
}
