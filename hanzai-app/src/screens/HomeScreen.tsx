import { useState } from 'react';
import { motion } from 'motion/react';
import { SearchInput } from '@/components/ui/SearchInput';
import { CategoryBlock } from '@/components/app/CategoryBlock';

const CATEGORIES = [
  { id: 'numeros',   label: 'Números',        hanzi: '数字', emoji: '🔢' },
  { id: 'colores',   label: 'Colores',         hanzi: '颜色', emoji: '🎨' },
  { id: 'comida',    label: 'Comida',          hanzi: '食物', emoji: '🍜' },
  { id: 'saludos',   label: 'Saludos',         hanzi: '问候', emoji: '👋' },
  { id: 'familia',   label: 'Familia',         hanzi: '家庭', emoji: '👨‍👩‍👧' },
  { id: 'tiempo',    label: 'Tiempo',          hanzi: '时间', emoji: '⏰' },
];

interface HomeScreenProps {
  onSearch: (query: string) => void;
}

export function HomeScreen({ onSearch }: HomeScreenProps) {
  const [greeting] = useState(() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Buenos días';
    if (hour < 19) return 'Buenas tardes';
    return 'Buenas noches';
  });

  return (
    <div className="pb-20">
      <div className="px-6 pt-6 pb-4">
        <p className="text-[var(--text-sm)] text-[var(--color-text-muted)]">{greeting} 🌙</p>
        <h2 className="text-[var(--text-xl)] font-semibold text-[var(--color-text-primary)] mt-0.5">
          ¿Qué aprenderemos hoy?
        </h2>
      </div>

      <div className="px-6 mb-6">
        <SearchInput onSubmit={onSearch} />
      </div>

      <div className="px-6">
        <p className="text-[var(--text-xs)] text-[var(--color-text-muted)] uppercase tracking-widest mb-3">
          Explorar
        </p>
        <div className="grid grid-cols-2 gap-3">
          {CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.3, ease: [0, 0, 0.2, 1] }}
            >
              <CategoryBlock
                label={cat.label}
                hanzi={cat.hanzi}
                emoji={cat.emoji}
                onClick={() => onSearch(cat.label)}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
