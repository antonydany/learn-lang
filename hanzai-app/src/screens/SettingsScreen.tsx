import { useState } from 'react';
import { motion } from 'motion/react';
import { Key, Cpu, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/cn';

interface SettingsScreenProps {
  initialApiKey: string;
  initialModel: string;
  onSave: (apiKey: string, model: string) => void;
  onBack: () => void;
  onSkip: () => void;
}

export function SettingsScreen({ initialApiKey, initialModel, onSave, onBack, onSkip }: SettingsScreenProps) {
  const [apiKey, setApiKey] = useState(initialApiKey);
  const [model, setModel] = useState(initialModel);
  const [showKey, setShowKey] = useState(false);

  const isValid = apiKey.trim().length > 0 && model.trim().length > 0;

  const handleSave = () => {
    if (isValid) onSave(apiKey.trim(), model.trim());
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg-base)] flex flex-col">
      <header className="flex items-center gap-3 px-5 h-14 bg-[var(--color-bg-base)]/80 backdrop-blur-md border-b border-[var(--color-border)] sticky top-0 z-[var(--z-sticky)]">
        <button
          type="button"
          onClick={onBack}
          className={cn(
            'w-8 h-8 -ml-1 rounded-[var(--radius-md)] flex items-center justify-center',
            'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]',
            'hover:bg-[var(--color-bg-subtle)]',
            'transition-colors duration-[var(--duration-fast)]',
          )}
          aria-label="Volver"
        >
          <ArrowLeft size={18} />
        </button>
        <div className="flex-1 min-w-0">
          <h1 className={cn(
            "font-['DM_Serif_Display'] text-[var(--text-2xl)] text-[var(--color-text-primary)] leading-none",
          )}>
            Configuración
          </h1>
          <p className="text-[var(--text-sm)] text-[var(--color-text-muted)] mt-0.5">
            Conecta tu cuenta de OpenRouter
          </p>
        </div>
      </header>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0, 0, 0.2, 1] }}
        className="flex-1 px-6 pt-10 pb-8 overflow-y-auto"
      >
        <div className="space-y-6">
          <div>
            <label className="flex items-center gap-2 text-[var(--text-sm)] font-medium text-[var(--color-text-primary)] mb-2">
              <Key size={14} className="text-[var(--color-accent)]" />
              API Key de OpenRouter
            </label>
            <div className="relative">
              <input
                type={showKey ? 'text' : 'password'}
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="sk-or-v1-..."
                className={cn(
                  'w-full h-11 pl-3 pr-10',
                  'bg-[var(--color-bg-subtle)] border border-[var(--color-border)]',
                  'rounded-[var(--radius-md)] outline-none',
                  'text-[var(--text-base)] text-[var(--color-text-primary)]',
                  'placeholder:text-[var(--color-text-muted)]',
                  'focus:border-[var(--color-accent)]/60',
                  'transition-colors duration-[var(--duration-fast)]',
                )}
              />
              <button
                type="button"
                onClick={() => setShowKey((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
                aria-label={showKey ? 'Ocultar key' : 'Mostrar key'}
              >
                {showKey ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            <p className="text-[var(--text-xs)] text-[var(--color-text-muted)] mt-1.5">
              Tu key se guarda solo en tu navegador. Consíguela en{' '}
              <a href="https://openrouter.ai/keys" target="_blank" rel="noreferrer"
                className="text-[var(--color-accent)] hover:underline">
                openrouter.ai/keys
              </a>
            </p>
          </div>

          <div>
            <label className="flex items-center gap-2 text-[var(--text-sm)] font-medium text-[var(--color-text-primary)] mb-2">
              <Cpu size={14} className="text-[var(--color-gold)]" />
              Modelo
            </label>
            <input
              type="text"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              placeholder="deepseek/deepseek-v4-flash:free"
              className={cn(
                'w-full h-11 px-3',
                'bg-[var(--color-bg-subtle)] border border-[var(--color-border)]',
                'rounded-[var(--radius-md)] outline-none',
                'text-[var(--text-base)] text-[var(--color-text-primary)]',
                'placeholder:text-[var(--color-text-muted)]',
                'focus:border-[var(--color-accent)]/60',
                'transition-colors duration-[var(--duration-fast)]',
              )}
            />
            <p className="text-[var(--text-xs)] text-[var(--color-text-muted)] mt-1.5">
              Ej: <code className="text-[var(--color-gold)]">deepseek/deepseek-v4-flash:free</code>
            </p>
          </div>

          <div className="flex gap-3 pt-4">
            <Button variant="secondary" onClick={onSkip} className="flex-1">
              Omitir
            </Button>
            <Button variant="primary" onClick={handleSave} disabled={!isValid} className="flex-1">
              Guardar
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
