# 汉字AI — Design System
### Versión 1.0 · Mayo 2026

> Sistema de diseño para la aplicación personal de aprendizaje de chino mandarín impulsada por IA. Cubre fundaciones visuales, componentes, patrones de interacción, arquitectura técnica y ejemplos de código listos para implementar con el stack seleccionado.

---

## Tabla de Contenidos

1. [Stack Tecnológico](#1-stack-tecnológico)
2. [Arquitectura del Proyecto](#2-arquitectura-del-proyecto)
3. [Fundaciones Visuales](#3-fundaciones-visuales)
   - 3.1 Paleta de Color
   - 3.2 Tipografía
   - 3.3 Espaciado y Grid
   - 3.4 Elevaciones y Sombras
   - 3.5 Motion Tokens
   - 3.6 Border Radius
4. [Design Tokens (CSS Variables)](#4-design-tokens-css-variables)
5. [Componentes — Átomos](#5-componentes--átomos)
   - Button, Badge, Chip, Spinner, Skeleton, Tooltip, Divider
6. [Componentes — Inputs](#6-componentes--inputs)
   - SearchInput, Textarea
7. [Componentes — Navegación](#7-componentes--navegación)
   - BottomNavigation, Header, Tabs, Breadcrumb
8. [Componentes — Feedback y Estados](#8-componentes--feedback-y-estados)
   - Toast, EmptyState, LoadingState, ErrorState
9. [Componentes — Contenedores](#9-componentes--contenedores)
   - Card, Sheet, Modal, Accordion
10. [Pantallas Principales](#10-pantallas-principales)
    - Welcome Screen
    - Home / Categorías
    - Learning View
11. [Componentes Específicos de la App](#11-componentes-específicos-de-la-app)
    - LanguageCard, CategoryBlock, SentenceCard, VariableChip, DesgloseLine, BasesSection
12. [Integración con la IA — Flujo de Streaming](#12-integración-con-la-ia--flujo-de-streaming)
13. [Prompt Engineering](#13-prompt-engineering)
14. [Accesibilidad](#14-accesibilidad)
15. [Responsive & Adaptive](#15-responsive--adaptive)
16. [Patrones UX](#16-patrones-ux)

---

## 1. Stack Tecnológico

### Frontend

| Capa | Tecnología | Versión (mayo 2026) | Notas |
|---|---|---|---|
| Framework UI | **React** | 19.x | Server Components opcionales |
| Build Tool | **Vite** | 6.x | ESM nativo, HMR ultrarrápido |
| Gestor de paquetes | **pnpm** | 9.x | Workspaces si escala a monorepo |
| Lenguaje | **TypeScript** | 5.5+ | strict mode activado |
| Routing | **TanStack Router** | 1.x | File-based routing, type-safe |
| Estado global | **Zustand** | 5.x | Ligero, sin boilerplate |
| Estado servidor | **TanStack Query** | 5.x | Cache, streaming, mutaciones |
| Styling | **Tailwind CSS v4** | 4.x | CSS-first config, @theme nativo |
| Componentes base | **Radix UI Primitives** | 2.x | Accesible, sin estilos propios |
| Animaciones | **Motion** (ex Framer Motion) | 12.x | Spring, stagger, layout animations |
| Íconos | **Lucide React** | 0.4x | Tree-shakeable |
| Fuentes | **Fontsource** | — | Self-hosted, sin FOSS CDN |
| Linting | **ESLint** + **Prettier** | — | eslint-config-react-app + ts |
| Testing | **Vitest** + **Playwright** | — | Unit + E2E |

### Backend / API Layer

| Capa | Tecnología | Notas |
|---|---|---|
| Runtime | **Node.js 22 LTS** (ESM) | — |
| Framework API | **Hono** | Edge-ready, ultralligero |
| Streaming | **ReadableStream / SSE** | Nativo en Hono |
| LLM Provider | **OpenRouter** | Modelo: `deepseek/deepseek-v4-flash:free` |
| Validación | **Zod** | Schemas compartidos front/back |
| Variables de entorno | **dotenv-flow** | `.env.local` para dev |

### Inicialización del Proyecto

```bash
# Crear el proyecto con Vite + React + TS
pnpm create vite@latest hanzai-app --template react-ts
cd hanzai-app

# Instalar dependencias principales
pnpm add react-router-dom@7 \
  @tanstack/react-query@5 \
  zustand@5 \
  motion@12 \
  lucide-react \
  zod \
  clsx \
  tailwind-merge

# Radix UI (solo los primitivos necesarios)
pnpm add @radix-ui/react-dialog \
  @radix-ui/react-tabs \
  @radix-ui/react-tooltip \
  @radix-ui/react-accordion \
  @radix-ui/react-toast \
  @radix-ui/react-progress

# Tailwind v4
pnpm add -D tailwindcss@4 @tailwindcss/vite

# Fontsource (tipografías seleccionadas)
pnpm add @fontsource-variable/noto-sans-sc \
  @fontsource-variable/inter \
  @fontsource/dm-serif-display

# Backend (si usa Node separado)
pnpm add hono @hono/node-server dotenv-flow
```

---

## 2. Arquitectura del Proyecto

```
hanzai-app/
├── public/
│   └── fonts/                  # Fallback local
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── index.css               # Tailwind + tokens globales
│   │
│   ├── design-system/          # ← Este documento se implementa aquí
│   │   ├── tokens.css          # CSS custom properties
│   │   ├── typography.css
│   │   └── animations.css
│   │
│   ├── components/
│   │   ├── ui/                 # Átomos y primitivos
│   │   │   ├── Button.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Chip.tsx
│   │   │   ├── Spinner.tsx
│   │   │   ├── Skeleton.tsx
│   │   │   ├── Tooltip.tsx
│   │   │   ├── Toast.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Sheet.tsx
│   │   │   └── index.ts
│   │   │
│   │   ├── navigation/
│   │   │   ├── BottomNav.tsx
│   │   │   ├── Header.tsx
│   │   │   └── Tabs.tsx
│   │   │
│   │   └── app/               # Componentes específicos de la app
│   │       ├── LanguageCard.tsx
│   │       ├── CategoryBlock.tsx
│   │       ├── SentenceCard.tsx
│   │       ├── VariableChip.tsx
│   │       ├── DesgloseLine.tsx
│   │       └── BasesSection.tsx
│   │
│   ├── screens/
│   │   ├── WelcomeScreen.tsx
│   │   ├── HomeScreen.tsx
│   │   └── LearningScreen.tsx
│   │
│   ├── hooks/
│   │   ├── useStreamingLesson.ts
│   │   └── useLessonStore.ts
│   │
│   ├── lib/
│   │   ├── api.ts              # Cliente OpenRouter
│   │   ├── parser.ts           # JSON streaming parser
│   │   └── cn.ts               # clsx + twMerge util
│   │
│   ├── types/
│   │   └── lesson.ts           # Tipos Zod inferidos
│   │
│   └── store/
│       └── appStore.ts         # Zustand global
│
├── server/                     # Hono API (opcional)
│   ├── index.ts
│   └── routes/
│       └── lesson.ts
│
├── vite.config.ts
├── tailwind.config.ts          # v4: mínimo, mayoría en CSS
├── tsconfig.json
└── package.json
```

---

## 3. Fundaciones Visuales

### 3.1 Paleta de Color

La paleta se inspira en la tinta china (*sumi*), papel de arroz y los sellos rojos (*chops*). Modo oscuro como default, modo claro como alternativa.

#### Paleta Primaria — Modo Oscuro (default)

| Token | Hex | Uso |
|---|---|---|
| `--color-bg-base` | `#0D0D0F` | Fondo principal |
| `--color-bg-surface` | `#16161A` | Cards, sheets |
| `--color-bg-elevated` | `#1E1E24` | Modales, tooltips |
| `--color-bg-subtle` | `#232329` | Input backgrounds |
| `--color-border` | `#2A2A32` | Bordes sutiles |
| `--color-border-strong` | `#3D3D4A` | Bordes activos |
| `--color-text-primary` | `#F0EDE8` | Texto principal |
| `--color-text-secondary` | `#9D9BAA` | Texto secundario |
| `--color-text-muted` | `#5C5A68` | Placeholders |
| `--color-accent` | `#E8341A` | Rojo sello (CTA principal) |
| `--color-accent-hover` | `#FF4B2D` | Hover del accent |
| `--color-accent-subtle` | `#2A1008` | Background accent suave |
| `--color-gold` | `#C9A84C` | Pinyin, tonos, detalles |
| `--color-gold-subtle` | `#1E1608` | Background gold suave |
| `--color-jade` | `#3DAA7A` | Éxito, variantes seleccionadas |
| `--color-jade-subtle` | `#081A10` | Background jade suave |

#### Paleta Primaria — Modo Claro

| Token | Hex | Uso |
|---|---|---|
| `--color-bg-base` | `#F8F5EF` | Fondo papel arroz |
| `--color-bg-surface` | `#FFFFFF` | Cards |
| `--color-bg-elevated` | `#FFFFFF` | Modales |
| `--color-bg-subtle` | `#F0ECE4` | Inputs |
| `--color-border` | `#E2DDD5` | Bordes |
| `--color-text-primary` | `#1A1814` | Texto |
| `--color-text-secondary` | `#6B6560` | Secundario |
| `--color-text-muted` | `#A8A29E` | Muted |
| `--color-accent` | `#C41E0C` | Rojo sello |
| `--color-gold` | `#A07830` | Pinyin |
| `--color-jade` | `#1E7A50` | Éxito |

#### Semánticos

| Token | Valor (dark) | Uso |
|---|---|---|
| `--color-success` | `var(--color-jade)` | Estados OK |
| `--color-warning` | `#D4882A` | Atención |
| `--color-error` | `#D43A2A` | Errores |
| `--color-info` | `#3A82C4` | Informativo |

---

### 3.2 Tipografía

#### Familias

| Rol | Fuente | Peso | Uso |
|---|---|---|---|
| Display / Marca | **DM Serif Display** | 400 | Títulos de pantalla, nombre de app |
| UI / Cuerpo | **Inter Variable** | 300–700 | Todo el texto de interfaz |
| Chino simplificado | **Noto Sans SC Variable** | 300–700 | Caracteres hanzi |
| Pinyin / Romanización | **Inter Variable** con `font-variant: small-caps` | 400 | Transcripciones |
| Código / Técnico | `ui-monospace, 'Cascadia Code'` | 400 | Snippets internos |

#### Escala Tipográfica

| Token | Size | Line-height | Tracking | Uso |
|---|---|---|---|---|
| `--text-xs` | `11px` | `1.4` | `0.04em` | Captions, tonos |
| `--text-sm` | `13px` | `1.5` | `0.01em` | Labels, badges |
| `--text-base` | `15px` | `1.6` | `0` | Body, descripciones |
| `--text-md` | `17px` | `1.5` | `-0.01em` | Texto destacado |
| `--text-lg` | `20px` | `1.4` | `-0.02em` | Subtítulos |
| `--text-xl` | `24px` | `1.3` | `-0.03em` | Títulos de sección |
| `--text-2xl` | `30px` | `1.2` | `-0.04em` | Títulos de pantalla |
| `--text-3xl` | `38px` | `1.1` | `-0.05em` | Display |
| `--text-hanzi-md` | `28px` | `1.4` | `0.05em` | Caracteres chinos en oraciones |
| `--text-hanzi-lg` | `40px` | `1.3` | `0.05em` | Caracteres chinos destacados |

#### Jerarquía de Headings

```css
h1 { font-family: var(--font-display); font-size: var(--text-3xl); font-weight: 400; }
h2 { font-family: var(--font-ui); font-size: var(--text-2xl); font-weight: 600; }
h3 { font-family: var(--font-ui); font-size: var(--text-xl); font-weight: 600; }
h4 { font-family: var(--font-ui); font-size: var(--text-lg); font-weight: 500; }
h5 { font-family: var(--font-ui); font-size: var(--text-md); font-weight: 500; }
h6 { font-family: var(--font-ui); font-size: var(--text-base); font-weight: 500; }
```

---

### 3.3 Espaciado y Grid

Sistema basado en múltiplos de **4px**.

| Token | Value | Alias común |
|---|---|---|
| `--space-1` | `4px` | xs |
| `--space-2` | `8px` | sm |
| `--space-3` | `12px` | — |
| `--space-4` | `16px` | md |
| `--space-5` | `20px` | — |
| `--space-6` | `24px` | lg |
| `--space-8` | `32px` | xl |
| `--space-10` | `40px` | 2xl |
| `--space-12` | `48px` | 3xl |
| `--space-16` | `64px` | 4xl |
| `--space-20` | `80px` | 5xl |

#### Grid / Layout

- **Mobile**: 1 columna, padding lateral `var(--space-4)` (16px)
- **Tablet** (≥768px): 2 columnas, gap `var(--space-6)`
- **Desktop** (≥1280px): max-width `480px` centrado (app mobile-first en web)
- **Safe areas**: `env(safe-area-inset-bottom)` para bottom nav en iOS

---

### 3.4 Elevaciones y Sombras

| Token | Value | Uso |
|---|---|---|
| `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.3)` | Cards sutiles |
| `--shadow-md` | `0 4px 12px rgba(0,0,0,0.4)` | Cards hover, dropdowns |
| `--shadow-lg` | `0 8px 32px rgba(0,0,0,0.5)` | Modales, sheets |
| `--shadow-accent` | `0 0 20px rgba(232,52,26,0.25)` | CTA buttons activos |
| `--shadow-gold` | `0 0 16px rgba(201,168,76,0.2)` | Pinyin highlights |

---

### 3.5 Motion Tokens

```css
/* Duraciones */
--duration-instant:  80ms;
--duration-fast:    150ms;
--duration-normal:  250ms;
--duration-slow:    400ms;
--duration-slower:  600ms;

/* Easings */
--ease-out:     cubic-bezier(0.0, 0, 0.2, 1);
--ease-in:      cubic-bezier(0.4, 0, 1, 1);
--ease-inout:   cubic-bezier(0.4, 0, 0.2, 1);
--ease-spring:  cubic-bezier(0.34, 1.56, 0.64, 1);  /* Bounce suave */
--ease-bounce:  cubic-bezier(0.68, -0.55, 0.27, 1.55);

/* Stagger base para listas */
--stagger-base: 60ms;
```

**Regla `prefers-reduced-motion`**: Todos los componentes deben respetar:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

### 3.6 Border Radius

| Token | Value | Uso |
|---|---|---|
| `--radius-sm` | `4px` | Badges, chips inline |
| `--radius-md` | `8px` | Inputs, botones |
| `--radius-lg` | `12px` | Cards |
| `--radius-xl` | `16px` | Sheets, modales |
| `--radius-2xl` | `24px` | Bottom sheets |
| `--radius-full` | `9999px` | Pills, avatares |

---

## 4. Design Tokens (CSS Variables)

Archivo completo: `src/design-system/tokens.css`

```css
/* ============================================
   HANZAI AI — Design Tokens
   src/design-system/tokens.css
   ============================================ */

@import url('@fontsource-variable/inter/index.css');
@import url('@fontsource-variable/noto-sans-sc/index.css');
@import url('@fontsource/dm-serif-display/index.css');

:root {
  /* === TIPOGRAFÍA === */
  --font-display: 'DM Serif Display', Georgia, serif;
  --font-ui: 'Inter Variable', 'Inter', system-ui, sans-serif;
  --font-hanzi: 'Noto Sans SC Variable', 'Noto Sans SC', sans-serif;
  --font-mono: ui-monospace, 'Cascadia Code', 'Fira Code', monospace;

  /* === ESCALA === */
  --text-xs:   0.6875rem;  /* 11px */
  --text-sm:   0.8125rem;  /* 13px */
  --text-base: 0.9375rem;  /* 15px */
  --text-md:   1.0625rem;  /* 17px */
  --text-lg:   1.25rem;    /* 20px */
  --text-xl:   1.5rem;     /* 24px */
  --text-2xl:  1.875rem;   /* 30px */
  --text-3xl:  2.375rem;   /* 38px */
  --text-hanzi-md: 1.75rem;  /* 28px */
  --text-hanzi-lg: 2.5rem;   /* 40px */

  /* === ESPACIADO === */
  --space-1:  0.25rem;
  --space-2:  0.5rem;
  --space-3:  0.75rem;
  --space-4:  1rem;
  --space-5:  1.25rem;
  --space-6:  1.5rem;
  --space-8:  2rem;
  --space-10: 2.5rem;
  --space-12: 3rem;
  --space-16: 4rem;
  --space-20: 5rem;

  /* === RADIUS === */
  --radius-sm:   4px;
  --radius-md:   8px;
  --radius-lg:   12px;
  --radius-xl:   16px;
  --radius-2xl:  24px;
  --radius-full: 9999px;

  /* === MOTION === */
  --duration-instant: 80ms;
  --duration-fast:   150ms;
  --duration-normal: 250ms;
  --duration-slow:   400ms;
  --duration-slower: 600ms;
  --ease-out:    cubic-bezier(0.0, 0, 0.2, 1);
  --ease-in:     cubic-bezier(0.4, 0, 1, 1);
  --ease-inout:  cubic-bezier(0.4, 0, 0.2, 1);
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  --stagger-base: 60ms;

  /* === SOMBRAS === */
  --shadow-sm:     0 1px 2px rgba(0,0,0,0.30);
  --shadow-md:     0 4px 12px rgba(0,0,0,0.40);
  --shadow-lg:     0 8px 32px rgba(0,0,0,0.50);
  --shadow-accent: 0 0 20px rgba(232,52,26,0.25);
  --shadow-gold:   0 0 16px rgba(201,168,76,0.20);

  /* === Z-INDEX LAYERS === */
  --z-base:    0;
  --z-raised:  10;
  --z-dropdown: 100;
  --z-sticky:  200;
  --z-overlay: 300;
  --z-modal:   400;
  --z-toast:   500;
  --z-tooltip: 600;
}

/* === TEMA OSCURO (default) === */
:root, [data-theme="dark"] {
  --color-bg-base:      #0D0D0F;
  --color-bg-surface:   #16161A;
  --color-bg-elevated:  #1E1E24;
  --color-bg-subtle:    #232329;
  --color-border:       #2A2A32;
  --color-border-strong:#3D3D4A;

  --color-text-primary:   #F0EDE8;
  --color-text-secondary: #9D9BAA;
  --color-text-muted:     #5C5A68;

  --color-accent:        #E8341A;
  --color-accent-hover:  #FF4B2D;
  --color-accent-subtle: #2A1008;

  --color-gold:        #C9A84C;
  --color-gold-subtle: #1E1608;

  --color-jade:        #3DAA7A;
  --color-jade-subtle: #081A10;

  --color-success: var(--color-jade);
  --color-warning: #D4882A;
  --color-error:   #D43A2A;
  --color-info:    #3A82C4;
}

/* === TEMA CLARO === */
[data-theme="light"] {
  --color-bg-base:      #F8F5EF;
  --color-bg-surface:   #FFFFFF;
  --color-bg-elevated:  #FFFFFF;
  --color-bg-subtle:    #F0ECE4;
  --color-border:       #E2DDD5;
  --color-border-strong:#C8C2BA;

  --color-text-primary:   #1A1814;
  --color-text-secondary: #6B6560;
  --color-text-muted:     #A8A29E;

  --color-accent:        #C41E0C;
  --color-accent-hover:  #E02010;
  --color-accent-subtle: #FFF0EE;

  --color-gold:        #A07830;
  --color-gold-subtle: #FFF8E8;

  --color-jade:        #1E7A50;
  --color-jade-subtle: #E8F5EE;

  --shadow-sm:     0 1px 2px rgba(0,0,0,0.08);
  --shadow-md:     0 4px 12px rgba(0,0,0,0.10);
  --shadow-lg:     0 8px 32px rgba(0,0,0,0.14);
}
```

---

## 5. Componentes — Átomos

### Utility: `cn()`

```typescript
// src/lib/cn.ts
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

---

### Button

**Variantes**: `primary` | `secondary` | `ghost` | `danger`  
**Tamaños**: `sm` | `md` | `lg`  
**Estados**: default, hover, active, loading, disabled

```tsx
// src/components/ui/Button.tsx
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
```

---

### Badge

```tsx
// src/components/ui/Badge.tsx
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
```

---

### Chip / Chip interactivo

```tsx
// src/components/ui/Chip.tsx
import { cn } from '@/lib/cn';
import { X } from 'lucide-react';

interface ChipProps {
  label: string;
  selected?: boolean;
  removable?: boolean;
  onClick?: () => void;
  onRemove?: () => void;
  className?: string;
}

export function Chip({ label, selected, removable, onClick, onRemove, className }: ChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'inline-flex items-center gap-1.5',
        'h-7 px-3 rounded-[var(--radius-full)]',
        'text-[var(--text-sm)] font-medium',
        'border transition-all duration-[var(--duration-fast)]',
        'focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] outline-none',
        selected
          ? 'bg-[var(--color-accent-subtle)] border-[var(--color-accent)]/40 text-[var(--color-accent)]'
          : 'bg-[var(--color-bg-subtle)] border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-text-primary)]',
        className,
      )}
    >
      {label}
      {removable && (
        <span
          role="button"
          tabIndex={0}
          onClick={(e) => { e.stopPropagation(); onRemove?.(); }}
          className="ml-0.5 opacity-60 hover:opacity-100 transition-opacity"
        >
          <X size={11} />
        </span>
      )}
    </button>
  );
}
```

---

### Spinner

```tsx
// src/components/ui/Spinner.tsx
import { cn } from '@/lib/cn';

interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizes = { sm: 'w-4 h-4', md: 'w-6 h-6', lg: 'w-8 h-8' };

export function Spinner({ size = 'md', className }: SpinnerProps) {
  return (
    <svg
      className={cn('animate-spin text-[var(--color-accent)]', sizes[size], className)}
      fill="none"
      viewBox="0 0 24 24"
      aria-label="Cargando"
      role="status"
    >
      <circle className="opacity-20" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
      <path className="opacity-80" fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      />
    </svg>
  );
}
```

---

### Skeleton

```tsx
// src/components/ui/Skeleton.tsx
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

// Skeleton específico para SentenceCard mientras carga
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
```

---

### Tooltip

```tsx
// src/components/ui/Tooltip.tsx
import * as RadixTooltip from '@radix-ui/react-tooltip';
import { cn } from '@/lib/cn';

interface TooltipProps {
  content: React.ReactNode;
  children: React.ReactNode;
  side?: 'top' | 'bottom' | 'left' | 'right';
  delay?: number;
}

export function Tooltip({ content, children, side = 'top', delay = 400 }: TooltipProps) {
  return (
    <RadixTooltip.Provider delayDuration={delay}>
      <RadixTooltip.Root>
        <RadixTooltip.Trigger asChild>{children}</RadixTooltip.Trigger>
        <RadixTooltip.Portal>
          <RadixTooltip.Content
            side={side}
            sideOffset={6}
            className={cn(
              'z-[var(--z-tooltip)] px-2.5 py-1.5',
              'bg-[var(--color-bg-elevated)] border border-[var(--color-border)]',
              'text-[var(--text-sm)] text-[var(--color-text-primary)]',
              'rounded-[var(--radius-md)] shadow-[var(--shadow-md)]',
              'animate-in fade-in-0 zoom-in-95',
              'data-[state=closed]:animate-out data-[state=closed]:fade-out-0',
            )}
          >
            {content}
            <RadixTooltip.Arrow className="fill-[var(--color-bg-elevated)]" />
          </RadixTooltip.Content>
        </RadixTooltip.Portal>
      </RadixTooltip.Root>
    </RadixTooltip.Provider>
  );
}
```

---

### Divider

```tsx
// src/components/ui/Divider.tsx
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
```

---

## 6. Componentes — Inputs

### SearchInput

```tsx
// src/components/ui/SearchInput.tsx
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
```

---

## 7. Componentes — Navegación

### Header

```tsx
// src/components/navigation/Header.tsx
import { ArrowLeft, Settings } from 'lucide-react';
import { cn } from '@/lib/cn';

interface HeaderProps {
  title?: string;
  subtitle?: string;
  showBack?: boolean;
  onBack?: () => void;
  actions?: React.ReactNode;
  className?: string;
}

export function Header({ title, subtitle, showBack, onBack, actions, className }: HeaderProps) {
  return (
    <header className={cn(
      'flex items-center gap-3 px-4 h-14',
      'bg-[var(--color-bg-base)]/80 backdrop-blur-md',
      'border-b border-[var(--color-border)]',
      'sticky top-0 z-[var(--z-sticky)]',
      className,
    )}>
      {showBack && (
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
      )}
      <div className="flex-1 min-w-0">
        {title && (
          <h1 className={cn(
            'text-[var(--text-md)] font-semibold text-[var(--color-text-primary)]',
            'truncate leading-tight',
          )}>
            {title}
          </h1>
        )}
        {subtitle && (
          <p className="text-[var(--text-xs)] text-[var(--color-text-muted)] truncate">
            {subtitle}
          </p>
        )}
      </div>
      {actions && <div className="flex items-center gap-1">{actions}</div>}
    </header>
  );
}
```

---

### BottomNavigation

```tsx
// src/components/navigation/BottomNav.tsx
import { BookOpen, House, History } from 'lucide-react';
import { cn } from '@/lib/cn';

interface NavItem {
  id: string;
  label: string;
  icon: React.ElementType;
  disabled?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home',    label: 'Inicio',   icon: House },
  { id: 'learn',   label: 'Aprender', icon: BookOpen },
  { id: 'history', label: 'Historial', icon: History },
];

interface BottomNavProps {
  active: string;
  onChange: (id: string) => void;
}

export function BottomNav({ active, onChange }: BottomNavProps) {
  return (
    <nav className={cn(
      'fixed bottom-0 inset-x-0 z-[var(--z-sticky)]',
      'bg-[var(--color-bg-surface)]/90 backdrop-blur-xl',
      'border-t border-[var(--color-border)]',
      'pb-[env(safe-area-inset-bottom)]',
    )}>
      <div className="flex items-center justify-around h-14 px-2">
        {NAV_ITEMS.map(({ id, label, icon: Icon, disabled }) => {
          const isActive = active === id;
          return (
            <button
              key={id}
              type="button"
              disabled={disabled}
              onClick={() => !disabled && onChange(id)}
              className={cn(
                'flex flex-col items-center gap-0.5 min-w-[56px] py-1',
                'transition-all duration-[var(--duration-fast)]',
                'rounded-[var(--radius-lg)]',
                'disabled:opacity-30 disabled:pointer-events-none',
                isActive
                  ? 'text-[var(--color-accent)]'
                  : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)]',
              )}
              aria-current={isActive ? 'page' : undefined}
              aria-label={label}
            >
              <Icon size={20} strokeWidth={isActive ? 2.2 : 1.8} />
              <span className={cn(
                'text-[10px] font-medium tracking-wide',
                isActive ? 'opacity-100' : 'opacity-70',
              )}>
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
```

---

## 8. Componentes — Feedback y Estados

### Toast

```tsx
// src/components/ui/Toast.tsx
import * as RadixToast from '@radix-ui/react-toast';
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';
import { cn } from '@/lib/cn';

export type ToastType = 'success' | 'error' | 'info';

interface ToastProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  type?: ToastType;
  title: string;
  description?: string;
}

const icons = {
  success: <CheckCircle size={16} className="text-[var(--color-jade)]" />,
  error:   <AlertCircle size={16} className="text-[var(--color-error)]" />,
  info:    <Info        size={16} className="text-[var(--color-info)]" />,
};

export function Toast({ open, onOpenChange, type = 'info', title, description }: ToastProps) {
  return (
    <RadixToast.Provider swipeDirection="right">
      <RadixToast.Root
        open={open}
        onOpenChange={onOpenChange}
        className={cn(
          'fixed bottom-20 left-4 right-4 z-[var(--z-toast)]',
          'flex items-start gap-3 p-4',
          'bg-[var(--color-bg-elevated)] border border-[var(--color-border)]',
          'rounded-[var(--radius-xl)] shadow-[var(--shadow-lg)]',
          'data-[state=open]:animate-in data-[state=open]:slide-in-from-bottom-4',
          'data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right',
          'transition-all duration-[var(--duration-normal)]',
        )}
      >
        <div className="mt-0.5 flex-shrink-0">{icons[type]}</div>
        <div className="flex-1 min-w-0">
          <RadixToast.Title className="text-[var(--text-sm)] font-semibold text-[var(--color-text-primary)]">
            {title}
          </RadixToast.Title>
          {description && (
            <RadixToast.Description className="text-[var(--text-sm)] text-[var(--color-text-secondary)] mt-0.5">
              {description}
            </RadixToast.Description>
          )}
        </div>
        <RadixToast.Close className="text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors">
          <X size={14} />
        </RadixToast.Close>
      </RadixToast.Root>
      <RadixToast.Viewport />
    </RadixToast.Provider>
  );
}
```

---

### EmptyState

```tsx
// src/components/ui/EmptyState.tsx
import { cn } from '@/lib/cn';
import { Button } from './Button';

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: { label: string; onClick: () => void };
  className?: string;
}

export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div className={cn(
      'flex flex-col items-center justify-center text-center py-16 px-6 gap-4',
      className,
    )}>
      {icon && (
        <div className="w-14 h-14 rounded-[var(--radius-xl)] bg-[var(--color-bg-subtle)] flex items-center justify-center text-[var(--color-text-muted)]">
          {icon}
        </div>
      )}
      <div className="space-y-1">
        <h3 className="text-[var(--text-md)] font-semibold text-[var(--color-text-primary)]">{title}</h3>
        {description && (
          <p className="text-[var(--text-sm)] text-[var(--color-text-secondary)] max-w-xs">{description}</p>
        )}
      </div>
      {action && (
        <Button variant="secondary" size="sm" onClick={action.onClick}>{action.label}</Button>
      )}
    </div>
  );
}
```

---

## 9. Componentes — Contenedores

### Card

```tsx
// src/components/ui/Card.tsx
import { cn } from '@/lib/cn';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  interactive?: boolean;
  onClick?: () => void;
}

export function Card({ children, className, interactive, onClick }: CardProps) {
  const Comp = interactive ? 'button' : 'div';
  return (
    <Comp
      onClick={onClick}
      className={cn(
        'bg-[var(--color-bg-surface)] border border-[var(--color-border)]',
        'rounded-[var(--radius-xl)] overflow-hidden',
        interactive && [
          'cursor-pointer text-left',
          'hover:border-[var(--color-border-strong)]',
          'hover:shadow-[var(--shadow-md)]',
          'active:scale-[0.99]',
          'transition-all duration-[var(--duration-fast)]',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]',
        ],
        className,
      )}
    >
      {children}
    </Comp>
  );
}
```

---

### Accordion

```tsx
// src/components/ui/Accordion.tsx
import * as RadixAccordion from '@radix-ui/react-accordion';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/cn';

interface AccordionItem {
  id: string;
  trigger: React.ReactNode;
  content: React.ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  defaultValue?: string;
  className?: string;
}

export function Accordion({ items, defaultValue, className }: AccordionProps) {
  return (
    <RadixAccordion.Root
      type="single"
      collapsible
      defaultValue={defaultValue}
      className={cn('space-y-2', className)}
    >
      {items.map(({ id, trigger, content }) => (
        <RadixAccordion.Item
          key={id}
          value={id}
          className="bg-[var(--color-bg-surface)] border border-[var(--color-border)] rounded-[var(--radius-lg)] overflow-hidden"
        >
          <RadixAccordion.Trigger className={cn(
            'flex w-full items-center justify-between p-4',
            'text-[var(--text-base)] font-medium text-[var(--color-text-primary)]',
            'hover:bg-[var(--color-bg-subtle)] transition-colors duration-[var(--duration-fast)]',
            '[&[data-state=open]>svg]:rotate-180',
          )}>
            {trigger}
            <ChevronDown size={16} className="text-[var(--color-text-muted)] transition-transform duration-[var(--duration-normal)] flex-shrink-0" />
          </RadixAccordion.Trigger>
          <RadixAccordion.Content className={cn(
            'overflow-hidden',
            'data-[state=open]:animate-in data-[state=open]:slide-in-from-top-1',
            'data-[state=closed]:animate-out data-[state=closed]:slide-out-to-top-1',
          )}>
            <div className="px-4 pb-4 text-[var(--text-sm)] text-[var(--color-text-secondary)]">
              {content}
            </div>
          </RadixAccordion.Content>
        </RadixAccordion.Item>
      ))}
    </RadixAccordion.Root>
  );
}
```

---

## 10. Pantallas Principales

### Welcome Screen

```tsx
// src/screens/WelcomeScreen.tsx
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
      {/* Logo / Título */}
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

      {/* Selección de idioma */}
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
```

---

### HomeScreen

```tsx
// src/screens/HomeScreen.tsx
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
  return (
    <div className="pb-20">
      {/* Greeting */}
      <div className="px-4 pt-6 pb-4">
        <p className="text-[var(--text-sm)] text-[var(--color-text-muted)]">Buenas tardes 🌙</p>
        <h2 className="text-[var(--text-xl)] font-semibold text-[var(--color-text-primary)] mt-0.5">
          ¿Qué aprenderemos hoy?
        </h2>
      </div>

      {/* Search */}
      <div className="px-4 mb-6">
        <SearchInput onSubmit={onSearch} />
      </div>

      {/* Categorías */}
      <div className="px-4">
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
```

---

### LearningScreen

```tsx
// src/screens/LearningScreen.tsx
import { motion, AnimatePresence } from 'motion/react';
import { BasesSection } from '@/components/app/BasesSection';
import { SentenceCard } from '@/components/app/SentenceCard';
import { SentenceCardSkeleton } from '@/components/ui/Skeleton';
import { useStreamingLesson } from '@/hooks/useStreamingLesson';
import type { LessonData } from '@/types/lesson';

interface LearningScreenProps {
  query: string;
}

export function LearningScreen({ query }: LearningScreenProps) {
  const { data, status } = useStreamingLesson(query);

  return (
    <div className="pb-24">
      {/* Bases Section */}
      <AnimatePresence>
        {(status === 'streaming' || status === 'done') && data?.bases && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0, 0, 0.2, 1] }}
            className="px-4 pt-4"
          >
            <BasesSection content={data.bases.contenido} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Skeleton mientras llegan oraciones */}
      {status === 'streaming' && (!data?.oraciones || data.oraciones.length === 0) && (
        <div className="px-4 pt-4 space-y-3">
          {[1, 2, 3].map((i) => (
            <SentenceCardSkeleton key={i} />
          ))}
        </div>
      )}

      {/* Oraciones */}
      <div className="px-4 pt-4 space-y-3">
        <AnimatePresence>
          {data?.oraciones?.map((oracion, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                delay: i * 0.1,
                duration: 0.4,
                ease: [0.34, 1.56, 0.64, 1],
              }}
            >
              <SentenceCard oracion={oracion} index={i} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
```

---

## 11. Componentes Específicos de la App

### CategoryBlock

```tsx
// src/components/app/CategoryBlock.tsx
import { cn } from '@/lib/cn';

interface CategoryBlockProps {
  label: string;
  hanzi: string;
  emoji: string;
  onClick: () => void;
  className?: string;
}

export function CategoryBlock({ label, hanzi, emoji, onClick, className }: CategoryBlockProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'w-full flex flex-col gap-2 p-4',
        'bg-[var(--color-bg-surface)] border border-[var(--color-border)]',
        'rounded-[var(--radius-xl)] text-left',
        'hover:border-[var(--color-border-strong)] hover:bg-[var(--color-bg-elevated)]',
        'active:scale-[0.97]',
        'transition-all duration-[var(--duration-fast)]',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]',
        className,
      )}
    >
      <span className="text-2xl">{emoji}</span>
      <div>
        <p className="text-[var(--text-base)] font-semibold text-[var(--color-text-primary)] leading-tight">
          {label}
        </p>
        <p className="text-[var(--text-sm)] text-[var(--color-gold)] font-['Noto_Sans_SC_Variable'] mt-0.5">
          {hanzi}
        </p>
      </div>
    </button>
  );
}
```

---

### BasesSection

```tsx
// src/components/app/BasesSection.tsx
import { BookOpen } from 'lucide-react';
import { cn } from '@/lib/cn';

interface BasesSectionProps {
  content: string;
  className?: string;
}

export function BasesSection({ content, className }: BasesSectionProps) {
  return (
    <div className={cn(
      'p-4 rounded-[var(--radius-xl)]',
      'bg-[var(--color-gold-subtle)] border border-[var(--color-gold)]/20',
      className,
    )}>
      <div className="flex items-center gap-2 mb-3">
        <BookOpen size={14} className="text-[var(--color-gold)]" />
        <h2 className="text-[var(--text-sm)] font-semibold text-[var(--color-gold)] uppercase tracking-widest">
          Bases
        </h2>
      </div>
      <div
        className={cn(
          'text-[var(--text-sm)] text-[var(--color-text-secondary)] leading-relaxed',
          'whitespace-pre-wrap',
          '[&_.hanzi]:font-["Noto_Sans_SC_Variable"] [&_.hanzi]:text-[var(--color-text-primary)] [&_.hanzi]:text-[var(--text-md)]',
          '[&_.pinyin]:text-[var(--color-gold)] [&_.pinyin]:font-medium',
        )}
      >
        {content}
      </div>
    </div>
  );
}
```

---

### VariableChip

```tsx
// src/components/app/VariableChip.tsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/cn';

interface Alternative {
  valor: string;
  representacion: string;
}

interface VariableChipProps {
  valorOriginal: string;
  alternativas: Alternative[];
  onSelect: (alternative: Alternative) => void;
  className?: string;
}

export function VariableChip({ valorOriginal, alternativas, onSelect, className }: VariableChipProps) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Alternative | null>(null);

  const handleSelect = (alt: Alternative) => {
    setSelected(alt);
    onSelect(alt);
    setOpen(false);
  };

  const displayValue = selected ? selected.valor : valorOriginal;

  return (
    <span className={cn('relative inline-block', className)}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          'inline-flex items-center gap-1 px-2 py-0.5',
          'rounded-[var(--radius-sm)]',
          'text-[var(--text-sm)] font-medium font-["Noto_Sans_SC_Variable"]',
          'border transition-all duration-[var(--duration-fast)]',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]',
          selected
            ? 'bg-[var(--color-jade-subtle)] border-[var(--color-jade)]/40 text-[var(--color-jade)]'
            : 'bg-[var(--color-accent-subtle)] border-[var(--color-accent)]/40 text-[var(--color-accent)]',
        )}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        {displayValue}
        <ChevronDown
          size={10}
          className={cn(
            'transition-transform duration-[var(--duration-fast)]',
            open && 'rotate-180',
          )}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 4, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.96 }}
            transition={{ duration: 0.15, ease: [0, 0, 0.2, 1] }}
            className={cn(
              'absolute bottom-full mb-2 left-0 z-[var(--z-dropdown)]',
              'min-w-[120px] p-1',
              'bg-[var(--color-bg-elevated)] border border-[var(--color-border)]',
              'rounded-[var(--radius-lg)] shadow-[var(--shadow-lg)]',
            )}
            role="listbox"
          >
            {/* Opción original */}
            <button
              type="button"
              onClick={() => { setSelected(null); onSelect({ valor: valorOriginal, representacion: valorOriginal }); setOpen(false); }}
              className={cn(
                'w-full flex items-center justify-between gap-3 px-3 py-2',
                'rounded-[var(--radius-md)] text-left',
                'text-[var(--text-sm)] text-[var(--color-text-muted)]',
                'hover:bg-[var(--color-bg-subtle)] transition-colors',
              )}
            >
              <span className="font-['Noto_Sans_SC_Variable']">{valorOriginal}</span>
              <span className="text-[var(--text-xs)] opacity-60">original</span>
            </button>

            <div className="h-px bg-[var(--color-border)] my-1" />

            {alternativas.map((alt) => (
              <button
                key={alt.valor}
                type="button"
                role="option"
                aria-selected={selected?.valor === alt.valor}
                onClick={() => handleSelect(alt)}
                className={cn(
                  'w-full flex items-center justify-between gap-3 px-3 py-2',
                  'rounded-[var(--radius-md)] text-left',
                  'text-[var(--text-sm)] transition-colors',
                  selected?.valor === alt.valor
                    ? 'bg-[var(--color-jade-subtle)] text-[var(--color-jade)]'
                    : 'text-[var(--color-text-primary)] hover:bg-[var(--color-bg-subtle)]',
                )}
              >
                <span className="font-['Noto_Sans_SC_Variable'] font-medium">{alt.valor}</span>
                <span className="text-[var(--text-xs)] text-[var(--color-text-muted)]">{alt.representacion}</span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </span>
  );
}
```

---

### DesgloseLine

```tsx
// src/components/app/DesgloseLine.tsx
import { cn } from '@/lib/cn';

interface DesgloseSegment {
  segmento: string;
  significado: string;
}

interface DesglosLineProps {
  segments: DesgloseSegment[];
  className?: string;
}

export function DesgloseLine({ segments, className }: DesglosLineProps) {
  return (
    <div className={cn('flex flex-wrap gap-x-4 gap-y-3 py-3', className)}>
      {segments.map((seg, i) => (
        <div key={i} className="flex flex-col items-center gap-1 min-w-0">
          <span className={cn(
            'font-["Noto_Sans_SC_Variable"] text-[var(--text-md)]',
            'text-[var(--color-text-primary)] leading-none',
          )}>
            {seg.segmento}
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
```

---

### SentenceCard

```tsx
// src/components/app/SentenceCard.tsx
import { useState, useCallback } from 'react';
import { ChevronDown, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/cn';
import { VariableChip } from './VariableChip';
import { DesgloseLine } from './DesgloseLine';
import type { Oracion, ElementoVariable } from '@/types/lesson';

interface SentenceCardProps {
  oracion: Oracion;
  index: number;
}

export function SentenceCard({ oracion, index }: SentenceCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [selectedVars, setSelectedVars] = useState<Record<number, string>>({});

  // Reconstruir la frase aplicando variables seleccionadas
  const renderFrase = useCallback(() => {
    if (!oracion.elementos_variables?.length) {
      return <span className="font-['Noto_Sans_SC_Variable']">{oracion.frase}</span>;
    }

    const parts: React.ReactNode[] = [];
    let lastIndex = 0;
    const sortedVars = [...oracion.elementos_variables].sort((a, b) => a.posicion - b.posicion);

    // Para cada variable, segmentamos la frase por posición en desglose
    sortedVars.forEach((el, vi) => {
      // Texto antes del elemento variable
      const before = oracion.frase.slice(lastIndex).split('').slice(0, el.valor_original.length).join('');
      const textBefore = oracion.frase.slice(lastIndex, oracion.frase.indexOf(el.valor_original, lastIndex));

      if (textBefore) {
        parts.push(
          <span key={`text-${vi}`} className="font-['Noto_Sans_SC_Variable']">{textBefore}</span>
        );
      }

      parts.push(
        <VariableChip
          key={`var-${vi}`}
          valorOriginal={el.valor_original}
          alternativas={el.alternativas}
          onSelect={(alt) => setSelectedVars((prev) => ({ ...prev, [el.posicion]: alt.valor }))}
        />
      );

      lastIndex = oracion.frase.indexOf(el.valor_original, lastIndex) + el.valor_original.length;
    });

    // Resto de la frase
    const remaining = oracion.frase.slice(lastIndex);
    if (remaining) {
      parts.push(<span key="text-end" className="font-['Noto_Sans_SC_Variable']">{remaining}</span>);
    }

    return parts;
  }, [oracion, selectedVars]);

  return (
    <div className={cn(
      'rounded-[var(--radius-xl)] border overflow-hidden',
      'bg-[var(--color-bg-surface)] border-[var(--color-border)]',
      'transition-all duration-[var(--duration-normal)]',
      expanded && 'border-[var(--color-border-strong)]',
    )}>
      {/* Header número */}
      <div className="flex items-center gap-2 px-4 pt-3 pb-1">
        <span className="text-[var(--text-xs)] text-[var(--color-text-muted)] tabular-nums">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      {/* Frase principal */}
      <div className="px-4 pb-2">
        <p className="text-[var(--text-hanzi-md)] leading-snug flex flex-wrap items-baseline gap-0.5">
          {renderFrase()}
        </p>
      </div>

      {/* Pinyin */}
      <div className="px-4 pb-3">
        <p className="text-[var(--text-sm)] text-[var(--color-gold)] font-medium tracking-wide">
          {oracion.pinyin}
        </p>
      </div>

      {/* Toggle desglose */}
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className={cn(
          'w-full flex items-center justify-between px-4 py-2.5',
          'border-t border-[var(--color-border)]',
          'text-[var(--text-xs)] text-[var(--color-text-muted)]',
          'hover:bg-[var(--color-bg-subtle)] hover:text-[var(--color-text-secondary)]',
          'transition-colors duration-[var(--duration-fast)]',
        )}
        aria-expanded={expanded}
      >
        <span className="flex items-center gap-1.5 uppercase tracking-widest">
          <Info size={11} />
          {expanded ? 'Ocultar desglose' : 'Ver desglose'}
        </span>
        <ChevronDown
          size={13}
          className={cn('transition-transform duration-[var(--duration-normal)]', expanded && 'rotate-180')}
        />
      </button>

      {/* Desglose expandible */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0, 0, 0.2, 1] }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 space-y-4">
              {/* Desglose por segmentos */}
              <DesgloseLine segments={oracion.desglose} />

              {/* Justificación */}
              {oracion.justificacion && (
                <div className="p-3 rounded-[var(--radius-lg)] bg-[var(--color-bg-subtle)]">
                  <p className="text-[var(--text-xs)] text-[var(--color-text-muted)] uppercase tracking-widest mb-1.5">
                    Contexto
                  </p>
                  <p className="text-[var(--text-sm)] text-[var(--color-text-secondary)] leading-relaxed">
                    {oracion.justificacion}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
```

---

## 12. Integración con la IA — Flujo de Streaming

### Tipos Zod

```typescript
// src/types/lesson.ts
import { z } from 'zod';

export const AlternativaSchema = z.object({
  valor: z.string(),
  representacion: z.string(),
});

export const ElementoVariableSchema = z.object({
  posicion: z.number(),
  valor_original: z.string(),
  alternativas: z.array(AlternativaSchema),
});

export const DesgloseSegmentoSchema = z.object({
  segmento: z.string(),
  significado: z.string(),
});

export const OracionSchema = z.object({
  frase: z.string(),
  pinyin: z.string(),
  desglose: z.array(DesgloseSegmentoSchema),
  justificacion: z.string(),
  elementos_variables: z.array(ElementoVariableSchema).default([]),
});

export const LessonDataSchema = z.object({
  bases: z.object({ contenido: z.string() }),
  oraciones: z.array(OracionSchema),
});

export type LessonData = z.infer<typeof LessonDataSchema>;
export type Oracion = z.infer<typeof OracionSchema>;
export type ElementoVariable = z.infer<typeof ElementoVariableSchema>;
```

---

### Hook de Streaming

```typescript
// src/hooks/useStreamingLesson.ts
import { useState, useEffect, useRef } from 'react';
import type { LessonData } from '@/types/lesson';

type StreamStatus = 'idle' | 'streaming' | 'done' | 'error';

export function useStreamingLesson(query: string) {
  const [data, setData] = useState<Partial<LessonData>>({});
  const [status, setStatus] = useState<StreamStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (!query) return;

    // Cancelar request anterior
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setData({});
    setStatus('streaming');
    setError(null);

    (async () => {
      try {
        const res = await fetch('/api/lesson', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query }),
          signal: controller.signal,
        });

        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        if (!res.body) throw new Error('No stream body');

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });

          // Intentar parsear JSON progresivo
          // Estrategia: acumular y re-parsear en cada chunk
          try {
            // Primero intentar JSON completo
            const parsed = JSON.parse(buffer);
            setData(parsed);
          } catch {
            // JSON incompleto: intentar extraer bases y oraciones parciales
            const partialData = parsePartialJSON(buffer);
            if (partialData) setData(partialData);
          }
        }

        setStatus('done');
      } catch (err) {
        if ((err as Error).name === 'AbortError') return;
        setError((err as Error).message);
        setStatus('error');
      }
    })();

    return () => controller.abort();
  }, [query]);

  return { data, status, error };
}

/**
 * Extrae datos parciales del JSON mientras llega por streaming.
 * Busca bloques completos de "bases" y elementos de "oraciones".
 */
function parsePartialJSON(buffer: string): Partial<LessonData> | null {
  const result: Partial<LessonData> = {};

  // Extraer bases si está completa
  const basesMatch = buffer.match(/"bases"\s*:\s*\{[^}]*"contenido"\s*:\s*"((?:[^"\\]|\\.)*)"/);
  if (basesMatch) {
    try {
      result.bases = { contenido: JSON.parse(`"${basesMatch[1]}"`) };
    } catch {}
  }

  // Extraer oraciones completas (cada objeto JSON cerrado)
  const oracionesMatch = buffer.match(/"oraciones"\s*:\s*\[([\s\S]*)/);
  if (oracionesMatch) {
    const oracionesStr = oracionesMatch[1];
    const oraciones: LessonData['oraciones'] = [];

    // Encontrar objetos JSON completos
    let depth = 0;
    let start = -1;
    for (let i = 0; i < oracionesStr.length; i++) {
      if (oracionesStr[i] === '{') {
        if (depth === 0) start = i;
        depth++;
      } else if (oracionesStr[i] === '}') {
        depth--;
        if (depth === 0 && start !== -1) {
          try {
            const obj = JSON.parse(oracionesStr.slice(start, i + 1));
            oraciones.push(obj);
          } catch {}
          start = -1;
        }
      }
    }

    if (oraciones.length > 0) result.oraciones = oraciones;
  }

  return Object.keys(result).length > 0 ? result : null;
}
```

---

### API Route (Hono)

```typescript
// server/routes/lesson.ts
import { Hono } from 'hono';
import { stream } from 'hono/streaming';
import { z } from 'zod';

const app = new Hono();

const SYSTEM_PROMPT = `Eres un asistente de aprendizaje del idioma chino mandarín. Genera una lección completa estructurada como JSON válido, sin texto fuera de él.

La estructura:
{
  "bases": {
    "contenido": "explicación clara con caracteres, pinyin con tonos, variantes y cuándo usar cada una"
  },
  "oraciones": [
    {
      "frase": "oración completa en chino simplificado",
      "pinyin": "transcripción pinyin con tonos",
      "desglose": [
        {"segmento": "parte", "significado": "significado y función gramatical"}
      ],
      "justificacion": "reglas gramaticales o culturales",
      "elementos_variables": [
        {
          "posicion": 0,
          "valor_original": "texto original",
          "alternativas": [
            {"valor": "alternativa en chino", "representacion": "etiqueta para el usuario"}
          ]
        }
      ]
    }
  ]
}

CRÍTICO: Incluye exactamente 5 oraciones. Cada una debe tener al menos 1 elemento variable con 3 alternativas. Las alternativas deben ser gramaticalmente correctas con clasificadores ajustados. Responde SOLO con el JSON, sin markdown ni backticks.`;

const RequestSchema = z.object({
  query: z.string().min(1).max(200),
  language: z.string().default('zh'),
});

app.post('/api/lesson', async (c) => {
  const body = await c.req.json().catch(() => null);
  const parsed = RequestSchema.safeParse(body);

  if (!parsed.success) {
    return c.json({ error: 'Solicitud inválida' }, 400);
  }

  const { query } = parsed.data;

  const userPrompt = `Genera una lección completa sobre: "${query}". Si es una palabra, muéstrala en contextos variados (afirmativo, negativo, pregunta, pasado). Si es un tema amplio como "números", usa diferentes objetos y acciones.`;

  return stream(c, async (stream) => {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
        'HTTP-Referer': process.env.APP_URL ?? 'http://localhost:5173',
        'X-Title': 'HanzaiAI',
      },
      body: JSON.stringify({
        model: 'deepseek/deepseek-v4-flash:free',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user',   content: userPrompt },
        ],
        stream: true,
        temperature: 0.3,
        max_tokens: 4000,
      }),
    });

    if (!response.ok || !response.body) {
      await stream.write('{"error":"Error del modelo"}');
      return;
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value, { stream: true });
      const lines = chunk.split('\n').filter((l) => l.startsWith('data: '));

      for (const line of lines) {
        const data = line.slice(6).trim();
        if (data === '[DONE]') break;
        try {
          const json = JSON.parse(data);
          const delta = json.choices?.[0]?.delta?.content ?? '';
          if (delta) await stream.write(delta);
        } catch {}
      }
    }
  });
});

export default app;
```

---

## 13. Prompt Engineering

### Estructura del Prompt Final

El prompt enviado al modelo tiene tres capas:

**1. System Prompt** — Define el rol, el formato de salida JSON estricto y las reglas de calidad (clasificadores, variantes, tonos).

**2. User Prompt** — Parametrizado con el `query` del usuario. Incluye la instrucción de contexto (palabra vs tema amplio).

**3. Temperatura** — Usar `0.3` para balancear precisión lingüística con variedad de oraciones.

### Guías para Calidad de Respuesta

```
✅ Incluir tonos en pinyin (mā má mǎ mà ma)
✅ Clasificadores correctos por sustantivo (个/本/条/张...)
✅ Alternativas gramaticalmente válidas al 100%
✅ Cubrir al menos 2 registros (formal/informal o tiempo verbal)
✅ Justificaciones con regla gramatical específica, no genérica
❌ No mezclar caracteres tradicionales y simplificados
❌ No generar alternativas con clasificador incorrecto
❌ No omitir le/了 en pasado, ba/吧 en sugerencias
```

### Validación Post-Parse con Zod

```typescript
// src/lib/parser.ts
import { LessonDataSchema, type LessonData } from '@/types/lesson';

export function validateLesson(raw: unknown): { ok: true; data: LessonData } | { ok: false; error: string } {
  const result = LessonDataSchema.safeParse(raw);
  if (result.success) return { ok: true, data: result.data };
  return { ok: false, error: result.error.issues.map((i) => i.message).join(', ') };
}
```

---

## 14. Accesibilidad

### Checklist WCAG 2.2 AA

| Criterio | Implementación |
|---|---|
| Contraste mínimo 4.5:1 (texto normal) | Tokens validados con color-contrast |
| Contraste mínimo 3:1 (texto grande, UI) | Borders y iconos validados |
| Foco visible | `focus-visible:ring-2` en todos los interactivos |
| Navegación por teclado | Radix UI gestiona foco en modales, dropdowns |
| ARIA labels | `aria-label`, `aria-expanded`, `aria-haspopup` |
| Roles semánticos | `role="listbox"`, `role="option"`, `role="status"` |
| Reduced motion | `@media (prefers-reduced-motion)` en tokens |
| Touch targets ≥ 44×44px | Mínimo `h-10 w-10` (40px) con padding extra |
| Screen reader | Spinner con `role="status"`, skeletons con `aria-hidden` |

### Contraste verificado

```
--color-text-primary   (#F0EDE8) sobre --color-bg-base   (#0D0D0F): 16.5:1 ✅
--color-text-secondary (#9D9BAA) sobre --color-bg-base   (#0D0D0F):  7.2:1 ✅
--color-gold           (#C9A84C) sobre --color-bg-surface (#16161A):  5.1:1 ✅
--color-accent         (#E8341A) sobre --color-bg-base   (#0D0D0F):  4.9:1 ✅
```

---

## 15. Responsive & Adaptive

La app es **mobile-first** con max-width contenido en desktop.

```css
/* src/index.css */
body {
  max-width: 480px;
  margin: 0 auto;
  min-height: 100dvh;
  background-color: var(--color-bg-base);
}

/* Breakpoints */
/* sm: 480px — tablet pequeña */
/* md: 768px — tablet */
/* lg: 1024px — desktop */
```

```typescript
// Tailwind v4 — src/index.css
@import "tailwindcss";

@theme {
  --breakpoint-sm: 480px;
  --breakpoint-md: 768px;
  --breakpoint-lg: 1024px;
}
```

### Touch Targets

Todos los elementos interactivos siguen la regla de mínimo `44×44px` de área táctil:

```tsx
// Ejemplo: botón de navegación con área táctil extendida
<button className="relative p-3 -m-2">   {/* Área táctil: 44px */}
  <Icon size={20} />
</button>
```

---

## 16. Patrones UX

### CRUD — Historial de Lecciones

```typescript
// src/store/appStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface HistoryItem {
  id: string;
  query: string;
  timestamp: number;
  language: string;
}

interface AppState {
  language: string | null;
  history: HistoryItem[];
  setLanguage: (lang: string) => void;
  addToHistory: (query: string) => void;
  clearHistory: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      language: null,
      history: [],
      setLanguage: (lang) => set({ language: lang }),
      addToHistory: (query) => {
        const item: HistoryItem = {
          id: crypto.randomUUID(),
          query,
          timestamp: Date.now(),
          language: get().language ?? 'zh',
        };
        set((s) => ({ history: [item, ...s.history].slice(0, 50) }));
      },
      clearHistory: () => set({ history: [] }),
    }),
    { name: 'hanzai-app-store' }
  )
);
```

### Progressive Disclosure

La `SentenceCard` implementa progressive disclosure: la frase y el pinyin siempre visibles, el desglose y la justificación ocultos tras un toggle. Esto reduce la carga cognitiva inicial.

### Optimistic UI — Variaciones

Al seleccionar una alternativa en `VariableChip`, la frase se actualiza **inmediatamente** sin nueva llamada al modelo. El modelo ya entregó las alternativas calculadas en el JSON inicial.

### Infinite Scroll — Futuro

Para listas largas de historial, implementar con `IntersectionObserver`:

```typescript
// Hook para infinite scroll
function useIntersectionObserver(callback: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) callback(); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [callback]);
  return ref;
}
```

### Undo — Variaciones

Al cambiar una variable en la oración, el chip original siempre actúa como "undo" al reselectar el valor original, sin necesidad de un stack explícito.

---

*汉字 AI Design System — v1.0 — Mayo 2026*  
*Última revisión: stack React 19 + Tailwind v4 + Motion 12 + Radix UI 2 + Hono + OpenRouter*