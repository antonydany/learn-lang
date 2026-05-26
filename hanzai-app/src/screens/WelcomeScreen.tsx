import { motion } from 'motion/react';
import { cn } from '@/lib/cn';

interface Language {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
  enabled: boolean;
  description: string;
}

const LANGUAGES: Language[] = [
  {
    code: 'zh',
    name: 'Chino',
    nativeName: '普通话',
    flag: '🇨🇳',
    enabled: true,
    description: 'Mandarín estándar · HSK 1-6',
  },
  {
    code: 'en',
    name: 'Inglés',
    nativeName: 'English',
    flag: '🇺🇸',
    enabled: false,
    description: 'Próximamente',
  },
];

interface WelcomeScreenProps {
  onSelectLanguage: (code: string) => void;
}

export function WelcomeScreen({ onSelectLanguage }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen bg-[var(--color-bg-base)] flex flex-col px-4 pt-16 pb-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0, 0, 0.2, 1] }}
        className="mb-12"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className={cn(
            'w-12 h-12 rounded-[var(--radius-xl)]',
            'bg-[var(--color-accent)] flex items-center justify-center',
            'text-2xl shadow-[var(--shadow-accent)]',
          )}>
            汉
          </div>
          <div>
            <h1 className="font-['DM_Serif_Display'] text-[var(--text-2xl)] text-[var(--color-text-primary)] leading-none">
              汉字 AI
            </h1>
            <p className="text-[var(--text-sm)] text-[var(--color-text-muted)] mt-0.5">
              Aprende con inteligencia artificial
            </p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.4 }}
      >
        <p className="text-[var(--text-sm)] text-[var(--color-text-muted)] uppercase tracking-widest mb-4">
          Selecciona un idioma
        </p>
        <div className="space-y-3">
          {LANGUAGES.map((lang, i) => (
            <motion.button
              key={lang.code}
              type="button"
              disabled={!lang.enabled}
              onClick={() => lang.enabled && onSelectLanguage(lang.code)}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.1, duration: 0.4, ease: [0, 0, 0.2, 1] }}
              className={cn(
                'w-full flex items-center gap-4 p-4',
                'rounded-[var(--radius-xl)] border text-left',
                'transition-all duration-[var(--duration-fast)]',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]',
                lang.enabled
                  ? 'bg-[var(--color-bg-surface)] border-[var(--color-border)] hover:border-[var(--color-accent)]/40 hover:shadow-[var(--shadow-md)] active:scale-[0.99]'
                  : 'bg-[var(--color-bg-subtle)] border-[var(--color-border)] opacity-40 cursor-not-allowed',
              )}
            >
              <span className="text-3xl">{lang.flag}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-[var(--text-md)] font-semibold text-[var(--color-text-primary)]">
                    {lang.name}
                  </span>
                  <span className="text-[var(--text-sm)] text-[var(--color-gold)] font-medium">
                    {lang.nativeName}
                  </span>
                </div>
                <p className="text-[var(--text-sm)] text-[var(--color-text-muted)] mt-0.5">
                  {lang.description}
                </p>
              </div>
              {lang.enabled ? (
                <div className="w-2 h-2 rounded-full bg-[var(--color-jade)] flex-shrink-0" />
              ) : (
                <span className="text-[var(--text-xs)] text-[var(--color-text-muted)] border border-[var(--color-border)] px-2 py-0.5 rounded-full">
                  Pronto
                </span>
              )}
            </motion.button>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
