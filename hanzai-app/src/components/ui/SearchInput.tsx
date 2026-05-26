import { useRef, useState, type KeyboardEvent } from 'react';
import { Search, Send, X } from 'lucide-react';
import { cn } from '@/lib/cn';

interface SearchInputProps {
  placeholder?: string;
  onSubmit: (value: string) => void;
  loading?: boolean;
  className?: string;
}

export function SearchInput({ placeholder = '¿Qué quieres aprender hoy?', onSubmit, loading, className }: SearchInputProps) {
  const [value, setValue] = useState('');
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = () => {
    const trimmed = value.trim();
    if (!trimmed || loading) return;
    onSubmit(trimmed);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className={cn(
      'relative flex items-end gap-2 p-3',
      'bg-[var(--color-bg-subtle)] border border-[var(--color-border)]',
      'rounded-[var(--radius-xl)]',
      'focus-within:border-[var(--color-accent)]/60',
      'transition-colors duration-[var(--duration-fast)]',
      className,
    )}>
      <Search
        size={16}
        className="text-[var(--color-text-muted)] mb-2 flex-shrink-0"
      />
      <textarea
        ref={inputRef}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        rows={1}
        className={cn(
          'flex-1 resize-none bg-transparent outline-none',
          'text-[var(--text-base)] text-[var(--color-text-primary)]',
          'placeholder:text-[var(--color-text-muted)]',
          'max-h-32 overflow-y-auto',
          'leading-relaxed',
        )}
        style={{ fieldSizing: 'content' } as React.CSSProperties}
      />
      {value && (
        <button
          type="button"
          onClick={() => setValue('')}
          className="mb-2 text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors"
        >
          <X size={14} />
        </button>
      )}
      <button
        type="button"
        onClick={handleSubmit}
        disabled={!value.trim() || loading}
        className={cn(
          'flex-shrink-0 mb-1 w-8 h-8 rounded-[var(--radius-md)]',
          'flex items-center justify-center',
          'transition-all duration-[var(--duration-fast)]',
          value.trim() && !loading
            ? 'bg-[var(--color-accent)] text-white shadow-[var(--shadow-accent)]'
            : 'bg-[var(--color-bg-elevated)] text-[var(--color-text-muted)]',
          'disabled:opacity-40',
        )}
        aria-label="Enviar"
      >
        <Send size={14} />
      </button>
    </div>
  );
}
