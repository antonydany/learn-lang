# 🌏 LinguaFlow — Design System & Component Library
### Web App para Aprendizaje de Idiomas via JSON Upload

---

## 🎨 Dirección Estética

**Concepto**: *"Ink & Circuit"* — la elegancia caligráfica del este asiático fusionada con la precisión técnica del aprendizaje moderno. Tinta sobre papel digital.

**Paleta de Color**:
```css
:root {
  --ink-black:      #0D0D0D;
  --rice-white:     #F5F0E8;
  --vermilion:      #C1381A;      /* acento primario — tinta roja tradicional */
  --gold-leaf:      #C9963B;      /* acento secundario */
  --stone-gray:     #4A4A52;
  --mist:           #D6D0C4;
  --surface:        #FDFAF4;
  --surface-raised: #FFFFFF;
  --shadow-ink:     rgba(13,13,13,0.12);
  --glow-vermilion: rgba(193,56,26,0.18);

  /* Dark mode */
  --dm-bg:          #111118;
  --dm-surface:     #1C1C26;
  --dm-text:        #EDE8DD;
  --dm-mist:        #2E2E3A;
}
```

**Tipografía**:
```css
/* Display / Títulos */
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,400&display=swap');
/* Body / UI */
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&display=swap');
/* Caracteres CJK / Monoespaciado */
@import url('https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;700&display=swap');

--font-display: 'Playfair Display', Georgia, serif;
--font-body:    'DM Sans', sans-serif;
--font-cjk:     'Noto Serif SC', 'Noto Serif JP', serif;
--font-mono:    'JetBrains Mono', 'Fira Code', monospace;
```

**Motion**:
```css
--ease-ink:    cubic-bezier(0.25, 0.1, 0.0, 1.0);  /* entrada suave como tinta */
--ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);   /* rebote suave */
--dur-fast:    150ms;
--dur-base:    280ms;
--dur-slow:    500ms;
```

---

## 📐 Layout Global

```
┌──────────────────────────────────────────────────────────────┐
│  NAVBAR  (sticky top, 64px)                                  │
├─────────────┬────────────────────────────────────────────────┤
│             │                                                │
│  SIDEBAR    │   MAIN CONTENT AREA                           │
│  (260px)    │   (flex-grow: 1)                              │
│  (collaps.) │                                                │
│             │                                                │
├─────────────┴────────────────────────────────────────────────┤
│  FOOTER  (auto height)                                       │
└──────────────────────────────────────────────────────────────┘
```

```html
<body class="app-shell">
  <div id="toast-region" role="alert" aria-live="polite"></div>
  <nav class="navbar" id="main-nav"></nav>
  <div class="layout-wrapper">
    <aside class="sidebar" id="main-sidebar"></aside>
    <main class="content-area" id="main-content"></main>
  </div>
  <footer class="footer" id="main-footer"></footer>
  <!-- Modals portal -->
  <div id="modal-root"></div>
</body>
```

```css
.app-shell {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: var(--surface);
  color: var(--ink-black);
  font-family: var(--font-body);
}

.layout-wrapper {
  display: flex;
  flex: 1;
  padding-top: 64px; /* navbar height */
}

.content-area {
  flex: 1;
  padding: 2rem 2.5rem;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
}

/* ── Responsive breakpoints ── */
/* Mobile  < 640px  */
/* Tablet  640–1024px */
/* Desktop > 1024px */

@media (max-width: 1024px) {
  .sidebar { transform: translateX(-100%); position: fixed; z-index: 200; }
  .sidebar.open { transform: translateX(0); }
}

@media (max-width: 640px) {
  .content-area { padding: 1rem; }
}
```

---

## 🧩 COMPONENTES — Índice Completo

| # | Componente | Descripción |
|---|-----------|-------------|
| 01 | Navbar | Barra de navegación principal |
| 02 | Sidebar | Panel lateral de navegación |
| 03 | Hero Section | Portada / Pantalla de bienvenida |
| 04 | Upload Drop Zone | Carga del JSON de frase |
| 05 | JSON Preview Panel | Previsualización del JSON cargado |
| 06 | Phrase Banner | Visualización de la frase completa |
| 07 | Token Card | Tarjeta por carácter/token |
| 08 | Token Grid | Cuadrícula de tokens |
| 09 | Word Group Chip | Agrupación de palabras del JSON |
| 10 | Reading Badge | Badge de pinyin / romaji / lectura |
| 11 | Variant Switcher | Simplificado ↔ Tradicional |
| 12 | Explanation Drawer | Panel deslizante con etimología |
| 13 | Audio Player | Reproducción TTS por token/frase |
| 14 | Flashcard Viewer | Modo estudio tipo flashcard |
| 15 | Quiz Module | Módulo de preguntas interactivas |
| 16 | Progress Bar | Barra de progreso |
| 17 | Stats Dashboard | Panel de estadísticas |
| 18 | Search Bar | Búsqueda de frases/palabras |
| 19 | Language Selector | Selector de idioma fuente/destino |
| 20 | Theme Toggle | Alternador día/noche |
| 21 | Breadcrumb | Ruta de navegación |
| 22 | Tabs | Navegación por pestañas |
| 23 | Modal | Ventana de diálogo |
| 24 | Drawer / Sheet | Panel lateral deslizante |
| 25 | Toast Notification | Notificaciones emergentes |
| 26 | Tooltip | Etiqueta contextual al hover |
| 27 | Popover | Globo de contenido al click |
| 28 | Accordion | Sección expandible/colapsable |
| 29 | Badge | Etiqueta de estado/categoría |
| 30 | Button | Botón en todas sus variantes |
| 31 | Icon Button | Botón solo icono |
| 32 | Input Text | Campo de texto |
| 33 | Textarea | Área de texto multilínea |
| 34 | Select / Dropdown | Selector desplegable |
| 35 | Checkbox | Casilla de verificación |
| 36 | Radio Group | Grupo de opciones únicas |
| 37 | Toggle Switch | Interruptor on/off |
| 38 | Slider | Control deslizante |
| 39 | Card | Contenedor elevado |
| 40 | Skeleton Loader | Estado de carga |
| 41 | Empty State | Estado sin contenido |
| 42 | Error State | Estado de error |
| 43 | Avatar | Imagen de perfil |
| 44 | Tag / Chip | Etiqueta removible |
| 45 | Divider | Separador visual |
| 46 | Footer | Pie de página |

---

## 01 · Navbar

La barra superior fija con logo, navegación central y acciones de usuario.

```html
<nav class="navbar" role="navigation" aria-label="Navegación principal">
  <div class="navbar__inner">

    <!-- Logo -->
    <a href="/" class="navbar__logo" aria-label="LinguaFlow — Inicio">
      <span class="navbar__logo-mark" aria-hidden="true">語</span>
      <span class="navbar__logo-text">LinguaFlow</span>
    </a>

    <!-- Nav links (desktop) -->
    <ul class="navbar__links" role="list">
      <li><a href="/learn"     class="navbar__link" data-active="true">Aprender</a></li>
      <li><a href="/library"   class="navbar__link">Biblioteca</a></li>
      <li><a href="/progress"  class="navbar__link">Progreso</a></li>
      <li><a href="/settings"  class="navbar__link">Ajustes</a></li>
    </ul>

    <!-- Actions -->
    <div class="navbar__actions">
      <button class="icon-btn" id="theme-toggle" aria-label="Cambiar tema">
        <svg class="icon icon--sun" ...></svg>
        <svg class="icon icon--moon" ...></svg>
      </button>
      <button class="icon-btn" aria-label="Notificaciones">
        <svg class="icon" ...></svg>
        <span class="navbar__badge">3</span>
      </button>
      <button class="avatar avatar--sm" aria-label="Abrir menú de usuario">
        <img src="/avatar.jpg" alt="Foto de perfil" />
      </button>
    </div>

    <!-- Hamburger (mobile) -->
    <button class="icon-btn navbar__hamburger" id="sidebar-toggle"
            aria-label="Abrir menú" aria-expanded="false"
            aria-controls="main-sidebar">
      <svg ...></svg>
    </button>

  </div>
</nav>
```

```css
.navbar {
  position: fixed;
  top: 0; left: 0; right: 0;
  height: 64px;
  z-index: 300;
  background: rgba(245,240,232,0.85);
  backdrop-filter: blur(16px) saturate(180%);
  border-bottom: 1px solid var(--mist);
}

.navbar__inner {
  max-width: 1400px;
  margin: 0 auto;
  height: 100%;
  padding: 0 2rem;
  display: flex;
  align-items: center;
  gap: 2rem;
}

.navbar__logo {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  text-decoration: none;
  flex-shrink: 0;
}

.navbar__logo-mark {
  font-family: var(--font-cjk);
  font-size: 1.75rem;
  color: var(--vermilion);
  line-height: 1;
  animation: logo-breathe 4s ease-in-out infinite;
}

@keyframes logo-breathe {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.75; }
}

.navbar__logo-text {
  font-family: var(--font-display);
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--ink-black);
  letter-spacing: -0.02em;
}

.navbar__links {
  display: flex;
  gap: 0;
  list-style: none;
  margin: 0 auto;
  padding: 0;
}

.navbar__link {
  display: block;
  padding: 0.5rem 1rem;
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--stone-gray);
  text-decoration: none;
  border-radius: 6px;
  transition: color var(--dur-fast), background var(--dur-fast);
  position: relative;
}

.navbar__link::after {
  content: '';
  position: absolute;
  bottom: -2px; left: 50%; right: 50%;
  height: 2px;
  background: var(--vermilion);
  transition: left var(--dur-base) var(--ease-ink),
              right var(--dur-base) var(--ease-ink);
}

.navbar__link[data-active="true"],
.navbar__link:hover { color: var(--ink-black); }

.navbar__link[data-active="true"]::after,
.navbar__link:hover::after { left: 1rem; right: 1rem; }

.navbar__actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-shrink: 0;
}

.navbar__badge {
  position: absolute;
  top: 4px; right: 4px;
  width: 16px; height: 16px;
  background: var(--vermilion);
  color: white;
  font-size: 0.6rem;
  font-weight: 700;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.navbar__hamburger { display: none; }

@media (max-width: 1024px) {
  .navbar__links { display: none; }
  .navbar__hamburger { display: flex; }
}
```

```js
// JS — Navbar toggle sidebar + scroll shadow
const navbarEl = document.getElementById('main-nav');
const sidebarToggle = document.getElementById('sidebar-toggle');
const sidebarEl = document.getElementById('main-sidebar');

sidebarToggle.addEventListener('click', () => {
  const isOpen = sidebarEl.classList.toggle('open');
  sidebarToggle.setAttribute('aria-expanded', isOpen);
});

window.addEventListener('scroll', () => {
  navbarEl.classList.toggle('navbar--scrolled', window.scrollY > 8);
}, { passive: true });
```

---

## 02 · Sidebar

Panel lateral con navegación secundaria, historial de frases y configuración rápida.

```html
<aside class="sidebar" id="main-sidebar" role="complementary"
       aria-label="Panel lateral">

  <!-- Sidebar Header -->
  <div class="sidebar__header">
    <span class="sidebar__label">Mi Biblioteca</span>
    <button class="icon-btn sidebar__close" id="sidebar-close"
            aria-label="Cerrar panel">✕</button>
  </div>

  <!-- Quick Upload -->
  <div class="sidebar__section">
    <button class="btn btn--primary btn--full" id="quick-upload">
      <svg class="icon" ...></svg>
      Subir JSON
    </button>
  </div>

  <hr class="divider" />

  <!-- Nav Group: Herramientas -->
  <nav class="sidebar__nav" aria-label="Herramientas de estudio">
    <p class="sidebar__nav-label">Estudio</p>
    <ul role="list">
      <li>
        <a href="/learn" class="sidebar__nav-item sidebar__nav-item--active">
          <svg class="icon" ...></svg>
          <span>Frase Actual</span>
          <span class="badge badge--muted">新</span>
        </a>
      </li>
      <li>
        <a href="/flashcards" class="sidebar__nav-item">
          <svg class="icon" ...></svg>
          <span>Flashcards</span>
        </a>
      </li>
      <li>
        <a href="/quiz" class="sidebar__nav-item">
          <svg class="icon" ...></svg>
          <span>Quiz</span>
        </a>
      </li>
    </ul>
  </nav>

  <hr class="divider" />

  <!-- Recent Phrases -->
  <div class="sidebar__section">
    <p class="sidebar__nav-label">Recientes</p>
    <ul class="sidebar__history" role="list">
      <li class="sidebar__history-item">
        <span class="sidebar__history-char">我爱学中文</span>
        <span class="sidebar__history-lang">ZH → ES</span>
      </li>
      <!-- más items -->
    </ul>
  </div>

  <!-- Bottom: Settings -->
  <div class="sidebar__footer">
    <a href="/settings" class="sidebar__nav-item">
      <svg class="icon" ...></svg>
      <span>Configuración</span>
    </a>
    <a href="/help" class="sidebar__nav-item">
      <svg class="icon" ...></svg>
      <span>Ayuda</span>
    </a>
  </div>

</aside>
```

```css
.sidebar {
  width: 260px;
  min-height: 100%;
  background: var(--surface-raised);
  border-right: 1px solid var(--mist);
  display: flex;
  flex-direction: column;
  padding: 1.25rem 0;
  flex-shrink: 0;
  transition: transform var(--dur-base) var(--ease-ink);
}

.sidebar__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1.25rem 1rem;
}

.sidebar__label {
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--stone-gray);
}

.sidebar__close { display: none; }

.sidebar__nav { padding: 0 0.75rem; }

.sidebar__nav-label {
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--mist);
  padding: 0 0.5rem;
  margin-bottom: 0.25rem;
}

.sidebar__nav-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.6rem 0.75rem;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 450;
  color: var(--stone-gray);
  text-decoration: none;
  transition: background var(--dur-fast), color var(--dur-fast);
  cursor: pointer;
  list-style: none;
}

.sidebar__nav-item:hover {
  background: rgba(193,56,26,0.06);
  color: var(--ink-black);
}

.sidebar__nav-item--active {
  background: var(--glow-vermilion);
  color: var(--vermilion);
  font-weight: 600;
}

.sidebar__footer {
  margin-top: auto;
  padding: 1rem 0.75rem 0;
  border-top: 1px solid var(--mist);
}

.sidebar__history { padding: 0 0.75rem; }

.sidebar__history-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0.5rem;
  border-radius: 6px;
  cursor: pointer;
  transition: background var(--dur-fast);
}

.sidebar__history-item:hover { background: rgba(0,0,0,0.04); }

.sidebar__history-char {
  font-family: var(--font-cjk);
  font-size: 1rem;
  color: var(--ink-black);
}

.sidebar__history-lang {
  font-size: 0.65rem;
  color: var(--stone-gray);
  background: var(--mist);
  border-radius: 4px;
  padding: 2px 6px;
}

@media (max-width: 1024px) {
  .sidebar {
    position: fixed;
    top: 0; left: 0;
    height: 100vh;
    z-index: 200;
    transform: translateX(-100%);
    box-shadow: 8px 0 32px var(--shadow-ink);
  }
  .sidebar.open { transform: translateX(0); }
  .sidebar__close { display: flex; }
}
```

---

## 03 · Hero Section

Pantalla de bienvenida mostrada cuando no hay ningún JSON cargado.

```html
<section class="hero" aria-labelledby="hero-title">
  <div class="hero__bg-art" aria-hidden="true">
    <!-- SVG decorativo: caracteres flotando -->
    <svg class="hero__bg-svg" viewBox="0 0 800 500" ...>
      <text x="60"  y="180" class="hero__bg-char" opacity="0.06">語</text>
      <text x="300" y="120" class="hero__bg-char" opacity="0.04">学</text>
      <text x="550" y="300" class="hero__bg-char" opacity="0.07">文</text>
      <text x="150" y="400" class="hero__bg-char" opacity="0.05">愛</text>
    </svg>
  </div>

  <div class="hero__content">
    <span class="hero__eyebrow">Aprendizaje por inmersión</span>
    <h1 class="hero__title" id="hero-title">
      Tu frase,<br>
      <em>descompuesta al átomo.</em>
    </h1>
    <p class="hero__subtitle">
      Sube un JSON con tu frase en cualquier idioma y
      explora cada carácter: lecturas, variantes,
      etimología y pronunciación.
    </p>
    <div class="hero__cta-group">
      <button class="btn btn--primary btn--lg" id="hero-upload-btn">
        <svg class="icon" ...></svg>
        Subir mi primera frase
      </button>
      <button class="btn btn--ghost btn--lg">
        Ver ejemplo
      </button>
    </div>
  </div>

  <!-- Decorative floating characters -->
  <div class="hero__floats" aria-hidden="true">
    <span class="hero__float hero__float--1" style="--delay:0s">我</span>
    <span class="hero__float hero__float--2" style="--delay:0.8s">爱</span>
    <span class="hero__float hero__float--3" style="--delay:1.6s">学</span>
    <span class="hero__float hero__float--4" style="--delay:2.4s">中</span>
    <span class="hero__float hero__float--5" style="--delay:3.2s">文</span>
  </div>
</section>
```

```css
.hero {
  position: relative;
  min-height: calc(100vh - 64px);
  display: flex;
  align-items: center;
  overflow: hidden;
}

.hero__bg-art {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.hero__bg-char {
  font-family: var(--font-cjk);
  font-size: 220px;
  fill: var(--ink-black);
}

.hero__content {
  position: relative;
  z-index: 1;
  max-width: 640px;
}

.hero__eyebrow {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  color: var(--vermilion);
  margin-bottom: 1.25rem;
  padding: 0.3rem 0.75rem;
  border: 1px solid var(--vermilion);
  border-radius: 4px;
}

.hero__title {
  font-family: var(--font-display);
  font-size: clamp(2.5rem, 6vw, 4.5rem);
  line-height: 1.1;
  letter-spacing: -0.03em;
  color: var(--ink-black);
  margin-bottom: 1.5rem;
}

.hero__title em {
  font-style: italic;
  color: var(--vermilion);
}

.hero__subtitle {
  font-size: 1.05rem;
  line-height: 1.7;
  color: var(--stone-gray);
  max-width: 480px;
  margin-bottom: 2.5rem;
}

.hero__cta-group {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

/* Floating characters */
.hero__float {
  position: absolute;
  font-family: var(--font-cjk);
  font-size: clamp(3rem, 8vw, 7rem);
  color: var(--ink-black);
  opacity: 0.06;
  animation: float-drift 8s ease-in-out infinite;
  animation-delay: var(--delay);
  pointer-events: none;
  user-select: none;
}

.hero__float--1 { top: 10%; right: 5%; }
.hero__float--2 { top: 55%; right: 20%; }
.hero__float--3 { top: 25%; right: 35%; }
.hero__float--4 { bottom: 15%; right: 8%; }
.hero__float--5 { top: 70%; right: 42%; }

@keyframes float-drift {
  0%, 100% { transform: translateY(0) rotate(-2deg); }
  50% { transform: translateY(-20px) rotate(2deg); }
}
```

---

## 04 · Upload Drop Zone

Zona de arrastre y clic para subir el JSON de la frase.

```html
<div class="upload-zone" id="upload-zone"
     role="button" tabindex="0"
     aria-label="Subir archivo JSON. Haz clic o arrastra el archivo aquí."
     data-state="idle">

  <!-- Idle state -->
  <div class="upload-zone__idle">
    <div class="upload-zone__icon-wrap" aria-hidden="true">
      <svg class="upload-zone__icon" viewBox="0 0 48 48" fill="none">
        <rect width="48" height="48" rx="12" fill="var(--glow-vermilion)"/>
        <path d="M24 32V16M24 16l-6 6M24 16l6 6" stroke="var(--vermilion)"
              stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M14 36h20" stroke="var(--mist)" stroke-width="2"
              stroke-linecap="round"/>
      </svg>
    </div>
    <p class="upload-zone__title">Arrastra tu JSON aquí</p>
    <p class="upload-zone__sub">o <span class="upload-zone__link">haz clic para explorar</span></p>
    <p class="upload-zone__hint">Solo archivos <code>.json</code> — máx. 1 MB</p>
  </div>

  <!-- Drag-over state (clase CSS añadida por JS) -->
  <div class="upload-zone__drag-overlay" aria-hidden="true">
    <span class="upload-zone__drag-text">¡Suéltalo!</span>
  </div>

  <!-- Error state -->
  <div class="upload-zone__error" hidden>
    <svg class="icon icon--error" ...></svg>
    <p class="upload-zone__error-msg" id="upload-error-msg"></p>
    <button class="btn btn--ghost btn--sm" id="upload-retry">Reintentar</button>
  </div>

  <input type="file" id="file-input" accept=".json" class="visually-hidden"
         aria-label="Seleccionar archivo JSON" />
</div>
```

```css
.upload-zone {
  border: 2px dashed var(--mist);
  border-radius: 16px;
  padding: 3rem 2rem;
  text-align: center;
  cursor: pointer;
  transition: border-color var(--dur-base), background var(--dur-base),
              transform var(--dur-fast) var(--ease-spring);
  position: relative;
  overflow: hidden;
  background: var(--surface-raised);
}

.upload-zone:hover,
.upload-zone:focus-visible {
  border-color: var(--vermilion);
  background: var(--glow-vermilion);
  outline: none;
}

.upload-zone:active { transform: scale(0.985); }

.upload-zone[data-state="drag"] {
  border-color: var(--vermilion);
  border-style: solid;
  background: var(--glow-vermilion);
  transform: scale(1.01);
}

.upload-zone[data-state="drag"] .upload-zone__drag-overlay {
  opacity: 1;
  pointer-events: auto;
}

.upload-zone__icon-wrap {
  display: inline-flex;
  margin-bottom: 1.25rem;
  animation: icon-bob 2.5s ease-in-out infinite;
}

@keyframes icon-bob {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
}

.upload-zone__icon { width: 56px; height: 56px; }

.upload-zone__title {
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--ink-black);
  margin-bottom: 0.35rem;
}

.upload-zone__sub {
  font-size: 0.9rem;
  color: var(--stone-gray);
}

.upload-zone__link {
  color: var(--vermilion);
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.upload-zone__hint {
  margin-top: 0.75rem;
  font-size: 0.78rem;
  color: var(--stone-gray);
}

.upload-zone__hint code {
  background: var(--mist);
  padding: 1px 5px;
  border-radius: 4px;
  font-family: var(--font-mono);
}

.upload-zone__drag-overlay {
  position: absolute;
  inset: 0;
  background: var(--glow-vermilion);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  pointer-events: none;
  transition: opacity var(--dur-fast);
}

.upload-zone__drag-text {
  font-size: 1.75rem;
  font-weight: 700;
  color: var(--vermilion);
  font-family: var(--font-display);
}
```

```js
const uploadZone = document.getElementById('upload-zone');
const fileInput  = document.getElementById('file-input');

// Click to open file picker
uploadZone.addEventListener('click', () => fileInput.click());
uploadZone.addEventListener('keydown', e => {
  if (e.key === 'Enter' || e.key === ' ') fileInput.click();
});

// Drag & drop
uploadZone.addEventListener('dragover', e => {
  e.preventDefault();
  uploadZone.dataset.state = 'drag';
});
['dragleave','dragend'].forEach(evt => {
  uploadZone.addEventListener(evt, () => uploadZone.dataset.state = 'idle');
});
uploadZone.addEventListener('drop', e => {
  e.preventDefault();
  uploadZone.dataset.state = 'idle';
  handleFile(e.dataTransfer.files[0]);
});

fileInput.addEventListener('change', () => handleFile(fileInput.files[0]));

function handleFile(file) {
  if (!file || !file.name.endsWith('.json')) {
    showUploadError('Solo se aceptan archivos .json');
    return;
  }
  const reader = new FileReader();
  reader.onload = e => {
    try {
      const data = JSON.parse(e.target.result);
      renderPhrase(data); // → dispara el resto de la UI
    } catch {
      showUploadError('El archivo no es un JSON válido.');
    }
  };
  reader.readAsText(file);
}

function showUploadError(msg) {
  document.getElementById('upload-error-msg').textContent = msg;
  uploadZone.querySelector('.upload-zone__error').hidden = false;
  uploadZone.querySelector('.upload-zone__idle').hidden = true;
}
```

---

## 05 · JSON Preview Panel

Panel colapsable que muestra el JSON cargado con syntax highlighting.

```html
<details class="json-preview" id="json-preview">
  <summary class="json-preview__header">
    <svg class="icon" ...></svg>
    <span>JSON cargado</span>
    <code class="json-preview__filename">frase_001.json</code>
    <span class="json-preview__chevron" aria-hidden="true">▾</span>
  </summary>
  <div class="json-preview__body">
    <div class="json-preview__toolbar">
      <button class="btn btn--ghost btn--xs" id="json-copy">Copiar</button>
      <button class="btn btn--ghost btn--xs" id="json-download">Descargar</button>
    </div>
    <pre class="json-preview__code" id="json-display"><code></code></pre>
  </div>
</details>
```

```css
.json-preview {
  border: 1px solid var(--mist);
  border-radius: 10px;
  overflow: hidden;
  margin-bottom: 2rem;
}

.json-preview__header {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.75rem 1.25rem;
  cursor: pointer;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--stone-gray);
  list-style: none;
  user-select: none;
  background: var(--surface);
}

.json-preview__header:hover { background: rgba(0,0,0,0.03); }

.json-preview__filename {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  background: var(--mist);
  padding: 2px 8px;
  border-radius: 4px;
  color: var(--stone-gray);
}

.json-preview__chevron {
  margin-left: auto;
  transition: transform var(--dur-fast);
}

.json-preview[open] .json-preview__chevron { transform: rotate(180deg); }

.json-preview__body { border-top: 1px solid var(--mist); }

.json-preview__toolbar {
  display: flex;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: var(--surface);
  border-bottom: 1px solid var(--mist);
}

.json-preview__code {
  margin: 0;
  padding: 1.25rem;
  background: #1C1C26;
  color: #EDE8DD;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  line-height: 1.7;
  overflow-x: auto;
  max-height: 320px;
}
```

```js
function renderJsonPreview(data) {
  const formatted = JSON.stringify(data, null, 2);
  // Syntax highlighting básico con regex
  const highlighted = formatted
    .replace(/("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?)/g, match =>
      match.endsWith(':')
        ? `<span style="color:#C1381A">${match}</span>`  // key
        : `<span style="color:#C9963B">${match}</span>`) // string value
    .replace(/\b(true|false)\b/g, '<span style="color:#7FB8CA">$1</span>')
    .replace(/\b(\d+)\b/g, '<span style="color:#9EA7CC">$1</span>');

  document.querySelector('#json-display code').innerHTML = highlighted;
}

document.getElementById('json-copy')?.addEventListener('click', () => {
  navigator.clipboard.writeText(currentJsonText);
  showToast('JSON copiado al portapapeles');
});
```

---

## 06 · Phrase Banner

Visualización hero de la frase completa con traducción.

```html
<section class="phrase-banner" aria-label="Frase a estudiar">
  <div class="phrase-banner__meta">
    <span class="badge badge--lang">ZH</span>
    <svg class="icon icon--arrow" aria-hidden="true">→</svg>
    <span class="badge badge--lang">ES</span>
    <span class="phrase-banner__id">frase_001</span>
  </div>

  <div class="phrase-banner__original" lang="zh"
       aria-label="Frase original en chino">
    <!-- Generado por JS: un span por token -->
    <span class="phrase-token" data-index="0" tabindex="0">我</span>
    <span class="phrase-token" data-index="1" tabindex="0">爱</span>
    <span class="phrase-token" data-index="2" tabindex="0">学</span>
    <span class="phrase-token phrase-token--grouped" data-index="3" tabindex="0">中</span>
    <span class="phrase-token phrase-token--grouped phrase-token--grouped-last"
          data-index="4" tabindex="0">文</span>
  </div>

  <p class="phrase-banner__translation">
    Me encanta estudiar chino
  </p>

  <!-- Audio control -->
  <button class="btn btn--ghost btn--sm phrase-banner__audio"
          aria-label="Reproducir frase completa">
    <svg class="icon" ...></svg>
    Escuchar frase
  </button>
</section>
```

```css
.phrase-banner {
  background: linear-gradient(135deg, var(--surface-raised) 0%, #FDF6E8 100%);
  border: 1px solid var(--mist);
  border-left: 4px solid var(--vermilion);
  border-radius: 16px;
  padding: 2rem 2.5rem;
  margin-bottom: 2.5rem;
  position: relative;
  overflow: hidden;
}

.phrase-banner::before {
  content: '文';
  position: absolute;
  right: -1rem;
  top: -1rem;
  font-family: var(--font-cjk);
  font-size: 120px;
  color: var(--ink-black);
  opacity: 0.03;
  pointer-events: none;
  line-height: 1;
}

.phrase-banner__meta {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}

.phrase-banner__id {
  margin-left: auto;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--mist);
}

.phrase-banner__original {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
  margin-bottom: 1rem;
  line-height: 1;
}

.phrase-token {
  font-family: var(--font-cjk);
  font-size: clamp(2.5rem, 6vw, 4rem);
  color: var(--ink-black);
  cursor: pointer;
  border-radius: 8px;
  padding: 0.15rem 0.25rem;
  transition: color var(--dur-fast), background var(--dur-fast),
              transform var(--dur-fast) var(--ease-spring);
  position: relative;
}

.phrase-token:hover,
.phrase-token:focus-visible {
  color: var(--vermilion);
  background: var(--glow-vermilion);
  transform: translateY(-4px);
  outline: none;
}

.phrase-token--grouped {
  /* Background sutil para indicar que forman palabra juntos */
  background: rgba(201,150,59,0.06);
  border-top: 2px solid var(--gold-leaf);
  border-bottom: 2px solid var(--gold-leaf);
  border-radius: 0;
}

.phrase-token--grouped:first-of-type {
  border-left: 2px solid var(--gold-leaf);
  border-radius: 8px 0 0 8px;
  padding-left: 0.4rem;
}

.phrase-token--grouped-last {
  border-right: 2px solid var(--gold-leaf);
  border-radius: 0 8px 8px 0;
  padding-right: 0.4rem;
}

.phrase-banner__translation {
  font-size: 1.15rem;
  color: var(--stone-gray);
  font-style: italic;
  font-family: var(--font-display);
  margin-bottom: 1.25rem;
}

.phrase-banner__audio {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
}
```

```js
function renderPhraseBanner(data) {
  const container = document.querySelector('.phrase-banner__original');
  container.innerHTML = '';

  // Identificar qué índices están "agrupados" (multi-char words)
  const groupedIndices = new Set();
  const lastInGroup = new Set();
  data.words.forEach(w => {
    if (w.indices.length > 1) {
      w.indices.forEach(i => groupedIndices.add(i));
      lastInGroup.add(w.indices[w.indices.length - 1]);
    }
  });

  data.tokens.forEach((token, i) => {
    const span = document.createElement('span');
    span.className = 'phrase-token';
    span.dataset.index = i;
    span.tabIndex = 0;
    span.lang = data.sourceLang;
    span.textContent = token.char;
    if (groupedIndices.has(i)) span.classList.add('phrase-token--grouped');
    if (lastInGroup.has(i)) span.classList.add('phrase-token--grouped-last');

    span.addEventListener('click', () => openTokenDetail(i, data));
    span.addEventListener('keydown', e => {
      if (e.key === 'Enter') openTokenDetail(i, data);
    });
    container.appendChild(span);
  });
}
```

---

## 07 · Token Card

Tarjeta individual por carácter. El componente más rico de la app.

```html
<article class="token-card" data-index="1" aria-label="Token: 爱">
  <!-- Header -->
  <div class="token-card__header">
    <span class="token-card__index">#2</span>
    <div class="token-card__variant-wrap">
      <!-- Variant Switcher (Componente 11) -->
      <div class="variant-switcher">
        <button class="variant-btn variant-btn--active"
                data-type="simplified" aria-pressed="true">简</button>
        <button class="variant-btn"
                data-type="traditional" aria-pressed="false">繁</button>
      </div>
    </div>
    <button class="icon-btn token-card__audio-btn"
            aria-label="Escuchar 爱">
      <svg class="icon" ...></svg>
    </button>
  </div>

  <!-- Character display -->
  <div class="token-card__char-wrap" aria-hidden="true">
    <span class="token-card__char" lang="zh">爱</span>
  </div>

  <!-- Reading Badge -->
  <div class="token-card__reading">
    <!-- Reading Badge (Componente 10) -->
    <span class="reading-badge">
      <span class="reading-badge__pinyin">ài</span>
      <span class="reading-badge__meaning">amar, amor</span>
    </span>
  </div>

  <!-- Word membership -->
  <div class="token-card__word-tag">
    <span class="word-group-chip" data-word="爱" aria-label="Pertenece a la palabra: 爱 = amar/encantar">
      爱 = <em>amar/encantar</em>
    </span>
  </div>

  <!-- Explanation (truncated) -->
  <p class="token-card__explanation">
    La forma simplificada eliminó el componente 心 (corazón)…
  </p>

  <!-- Actions -->
  <div class="token-card__actions">
    <button class="btn btn--ghost btn--xs token-card__expand-btn"
            aria-label="Ver etimología completa de 爱">
      Etimología completa
      <svg class="icon" ...></svg>
    </button>
    <button class="icon-btn" aria-label="Guardar 爱 en favoritos">
      ★
    </button>
  </div>
</article>
```

```css
.token-card {
  background: var(--surface-raised);
  border: 1px solid var(--mist);
  border-radius: 16px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  transition: box-shadow var(--dur-base), transform var(--dur-fast) var(--ease-spring);
  position: relative;
  overflow: hidden;
}

.token-card::after {
  /* Ink blot decorativo en esquina */
  content: '';
  position: absolute;
  bottom: -20px; right: -20px;
  width: 80px; height: 80px;
  border-radius: 50%;
  background: var(--glow-vermilion);
  pointer-events: none;
}

.token-card:hover {
  box-shadow: 0 8px 32px var(--shadow-ink);
  transform: translateY(-4px);
}

.token-card__header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.token-card__index {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--mist);
  font-weight: 600;
}

.token-card__variant-wrap { margin-left: auto; }

.token-card__char-wrap {
  display: flex;
  justify-content: center;
  padding: 0.5rem 0;
}

.token-card__char {
  font-family: var(--font-cjk);
  font-size: 4rem;
  color: var(--ink-black);
  line-height: 1;
  transition: color var(--dur-base), transform var(--dur-base) var(--ease-spring);
}

/* Animación al cambiar variante */
.token-card__char.switching {
  transform: rotateY(90deg);
  opacity: 0;
}

.token-card__reading {
  display: flex;
  justify-content: center;
}

.token-card__explanation {
  font-size: 0.84rem;
  line-height: 1.6;
  color: var(--stone-gray);
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.token-card__actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: auto;
}
```

---

## 08 · Token Grid

Cuadrícula responsiva que contiene todas las Token Cards.

```html
<section class="token-grid" aria-label="Caracteres de la frase">
  <div class="token-grid__header">
    <h2 class="token-grid__title">
      Caracteres
      <span class="badge badge--muted">5</span>
    </h2>
    <div class="token-grid__controls">
      <button class="btn btn--ghost btn--xs" id="grid-view-btn"
              aria-label="Vista cuadrícula" aria-pressed="true">⊞</button>
      <button class="btn btn--ghost btn--xs" id="list-view-btn"
              aria-label="Vista lista" aria-pressed="false">≡</button>
    </div>
  </div>

  <div class="token-grid__items" id="token-grid-items"
       role="list" aria-label="Lista de tokens">
    <!-- Token Cards insertadas por JS -->
  </div>
</section>
```

```css
.token-grid { margin-bottom: 3rem; }

.token-grid__header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.25rem;
}

.token-grid__title {
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.token-grid__controls { margin-left: auto; display: flex; gap: 0.35rem; }

.token-grid__items {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1.25rem;
}

/* List view */
.token-grid__items--list {
  grid-template-columns: 1fr;
}

.token-grid__items--list .token-card {
  flex-direction: row;
  align-items: center;
}

.token-grid__items--list .token-card__char { font-size: 2.5rem; }

/* Stagger entrance animation */
.token-card {
  animation: card-enter var(--dur-slow) var(--ease-ink) both;
}

@keyframes card-enter {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* JS sets --i for each card */
.token-card { animation-delay: calc(var(--i, 0) * 80ms); }
```

```js
function renderTokenGrid(data) {
  const grid = document.getElementById('token-grid-items');
  grid.innerHTML = '';

  data.tokens.forEach((token, i) => {
    const card = buildTokenCard(token, i, data);
    card.style.setProperty('--i', i);
    grid.appendChild(card);
  });
}

// Toggle grid/list view
document.getElementById('grid-view-btn')?.addEventListener('click', () => {
  const grid = document.getElementById('token-grid-items');
  grid.classList.remove('token-grid__items--list');
});
document.getElementById('list-view-btn')?.addEventListener('click', () => {
  const grid = document.getElementById('token-grid-items');
  grid.classList.add('token-grid__items--list');
});
```

---

## 09 · Word Group Chip

Muestra las palabras compuestas por múltiples caracteres.

```html
<section class="words-section" aria-label="Palabras identificadas">
  <h2 class="section-title">Palabras</h2>
  <div class="words-list">
    <div class="word-group-chip" data-word="我"
         role="button" tabindex="0">
      <span class="word-group-chip__chars" lang="zh">我</span>
      <span class="word-group-chip__sep" aria-hidden="true">=</span>
      <span class="word-group-chip__translation">yo</span>
    </div>
    <div class="word-group-chip word-group-chip--multi" data-word="中文"
         role="button" tabindex="0">
      <span class="word-group-chip__chars" lang="zh">中文</span>
      <span class="word-group-chip__sep" aria-hidden="true">=</span>
      <span class="word-group-chip__translation">idioma chino</span>
      <span class="badge badge--info word-group-chip__multi-badge">2 char</span>
    </div>
  </div>
</section>
```

```css
.words-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.word-group-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0.9rem;
  border: 1.5px solid var(--mist);
  border-radius: 100px;
  cursor: pointer;
  background: var(--surface-raised);
  transition: border-color var(--dur-fast), background var(--dur-fast),
              transform var(--dur-fast) var(--ease-spring);
  font-size: 0.9rem;
}

.word-group-chip:hover,
.word-group-chip:focus-visible {
  border-color: var(--vermilion);
  background: var(--glow-vermilion);
  transform: scale(1.04);
  outline: none;
}

.word-group-chip--multi {
  border-color: var(--gold-leaf);
  background: rgba(201,150,59,0.05);
}

.word-group-chip__chars {
  font-family: var(--font-cjk);
  font-size: 1.1rem;
  font-weight: 700;
}

.word-group-chip__sep { color: var(--mist); }

.word-group-chip__translation {
  color: var(--stone-gray);
  font-style: italic;
}

.word-group-chip__multi-badge { font-size: 0.65rem; }
```

---

## 10 · Reading Badge

Badge que muestra pinyin/romaji y significado.

```html
<span class="reading-badge" aria-label="Lectura: ài, significa amar, amor">
  <span class="reading-badge__pinyin" lang="zh-Latn">ài</span>
  <span class="reading-badge__dot" aria-hidden="true">·</span>
  <span class="reading-badge__meaning">amar, amor</span>
</span>
```

```css
.reading-badge {
  display: inline-flex;
  align-items: baseline;
  gap: 0.4rem;
  background: var(--surface);
  border: 1px solid var(--mist);
  border-radius: 100px;
  padding: 0.3rem 0.75rem;
  font-size: 0.85rem;
}

.reading-badge__pinyin {
  font-weight: 700;
  color: var(--vermilion);
  font-family: var(--font-body);
  letter-spacing: 0.02em;
}

.reading-badge__dot { color: var(--mist); }

.reading-badge__meaning {
  color: var(--stone-gray);
  font-style: italic;
}
```

---

## 11 · Variant Switcher

Alterna entre forma simplificada y tradicional.

```html
<div class="variant-switcher" role="group" aria-label="Variante del carácter">
  <button class="variant-btn variant-btn--active"
          data-type="simplified" aria-pressed="true"
          title="Simplificado (简体)">简</button>
  <button class="variant-btn"
          data-type="traditional" aria-pressed="false"
          title="Tradicional (繁體)">繁</button>
</div>
```

```css
.variant-switcher {
  display: inline-flex;
  border: 1px solid var(--mist);
  border-radius: 8px;
  overflow: hidden;
}

.variant-btn {
  padding: 0.25rem 0.6rem;
  font-size: 0.75rem;
  font-family: var(--font-cjk);
  background: none;
  border: none;
  cursor: pointer;
  color: var(--stone-gray);
  transition: background var(--dur-fast), color var(--dur-fast);
}

.variant-btn:not(:last-child) { border-right: 1px solid var(--mist); }

.variant-btn--active,
.variant-btn[aria-pressed="true"] {
  background: var(--vermilion);
  color: white;
}
```

```js
document.querySelectorAll('.variant-switcher').forEach(switcher => {
  switcher.querySelectorAll('.variant-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      switcher.querySelectorAll('.variant-btn').forEach(b => {
        b.classList.remove('variant-btn--active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('variant-btn--active');
      btn.setAttribute('aria-pressed', 'true');

      // Animar el carácter mientras cambia
      const card = btn.closest('.token-card');
      const charEl = card?.querySelector('.token-card__char');
      if (charEl) {
        charEl.classList.add('switching');
        setTimeout(() => {
          charEl.textContent = btn.dataset.value;
          charEl.classList.remove('switching');
        }, 150);
      }
    });
  });
});
```

---

## 12 · Explanation Drawer

Panel lateral deslizante con la etimología completa del token.

```html
<div class="drawer" id="explanation-drawer" role="dialog"
     aria-modal="true" aria-labelledby="drawer-title" hidden>
  <div class="drawer__backdrop"></div>
  <div class="drawer__panel">
    <div class="drawer__header">
      <div class="drawer__title-group">
        <span class="drawer__char" lang="zh">爱</span>
        <div>
          <h2 class="drawer__title" id="drawer-title">Etimología</h2>
          <p class="drawer__subtitle">ài · amar, amor</p>
        </div>
      </div>
      <button class="icon-btn drawer__close" aria-label="Cerrar">✕</button>
    </div>

    <div class="drawer__body">
      <!-- Explanation -->
      <section class="drawer__section">
        <h3 class="drawer__section-title">Origen</h3>
        <p class="drawer__text">
          La forma simplificada eliminó el componente 心 (corazón) del
          tradicional 愛, pero conserva el sentido de 'sentimiento'.
        </p>
      </section>

      <!-- Variants comparison -->
      <section class="drawer__section">
        <h3 class="drawer__section-title">Variantes</h3>
        <div class="drawer__variants">
          <div class="drawer__variant-item">
            <span class="drawer__variant-char">爱</span>
            <span class="drawer__variant-label">简体 Simplificado</span>
          </div>
          <div class="drawer__variant-item">
            <span class="drawer__variant-char">愛</span>
            <span class="drawer__variant-label">繁體 Tradicional</span>
          </div>
        </div>
      </section>

      <!-- Readings list -->
      <section class="drawer__section">
        <h3 class="drawer__section-title">Lecturas</h3>
        <ul class="drawer__readings">
          <li class="drawer__reading-item">
            <span class="reading-badge">
              <span class="reading-badge__pinyin">ài</span>
              <span class="reading-badge__dot">·</span>
              <span class="reading-badge__meaning">amar, amor</span>
            </span>
            <button class="icon-btn" aria-label="Reproducir ài">🔊</button>
          </li>
        </ul>
      </section>
    </div>

    <div class="drawer__footer">
      <button class="btn btn--primary btn--full">
        Añadir a flashcards
      </button>
    </div>
  </div>
</div>
```

```css
.drawer {
  position: fixed;
  inset: 0;
  z-index: 400;
  display: flex;
  justify-content: flex-end;
}

.drawer[hidden] { display: none; }

.drawer__backdrop {
  position: absolute;
  inset: 0;
  background: rgba(13,13,13,0.5);
  backdrop-filter: blur(4px);
  animation: fade-in var(--dur-base) var(--ease-ink);
}

.drawer__panel {
  position: relative;
  width: 420px;
  max-width: 100%;
  height: 100%;
  background: var(--surface-raised);
  display: flex;
  flex-direction: column;
  animation: slide-in-right var(--dur-base) var(--ease-ink);
  overflow: hidden;
}

@keyframes slide-in-right {
  from { transform: translateX(100%); }
  to   { transform: translateX(0); }
}

.drawer__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.5rem;
  border-bottom: 1px solid var(--mist);
  flex-shrink: 0;
}

.drawer__title-group {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.drawer__char {
  font-family: var(--font-cjk);
  font-size: 3rem;
  color: var(--vermilion);
  line-height: 1;
}

.drawer__title {
  font-family: var(--font-display);
  font-size: 1.1rem;
  font-weight: 700;
  margin: 0;
}

.drawer__subtitle { font-size: 0.8rem; color: var(--stone-gray); }

.drawer__body {
  flex: 1;
  overflow-y: auto;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

.drawer__section-title {
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--stone-gray);
  margin-bottom: 0.75rem;
}

.drawer__text { font-size: 0.9rem; line-height: 1.7; color: var(--stone-gray); }

.drawer__variants {
  display: flex;
  gap: 1rem;
}

.drawer__variant-item {
  flex: 1;
  text-align: center;
  padding: 1rem;
  border: 1px solid var(--mist);
  border-radius: 10px;
}

.drawer__variant-char {
  font-family: var(--font-cjk);
  font-size: 2.5rem;
  display: block;
  margin-bottom: 0.5rem;
}

.drawer__variant-label { font-size: 0.75rem; color: var(--stone-gray); }

.drawer__footer {
  padding: 1rem 1.5rem;
  border-top: 1px solid var(--mist);
  flex-shrink: 0;
}
```

---

## 13 · Audio Player

Reproducción TTS (Text-to-Speech) por token o frase completa.

```html
<div class="audio-player" role="group" aria-label="Reproductor de audio">
  <button class="audio-player__play icon-btn" id="audio-play-btn"
          aria-label="Reproducir" aria-pressed="false">
    <svg class="icon icon--play" ...></svg>
    <svg class="icon icon--pause" hidden ...></svg>
  </button>

  <div class="audio-player__waveform" aria-hidden="true">
    <!-- 20 barras animadas -->
    <span class="audio-player__bar" style="--h:40%"></span>
    <span class="audio-player__bar" style="--h:70%"></span>
    <!-- ... -->
  </div>

  <span class="audio-player__speed">
    <button class="btn btn--ghost btn--xs" id="speed-toggle">1×</button>
  </span>
</div>
```

```css
.audio-player {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem 0.75rem;
  background: var(--surface);
  border: 1px solid var(--mist);
  border-radius: 100px;
}

.audio-player__waveform {
  display: flex;
  align-items: center;
  gap: 2px;
  height: 24px;
}

.audio-player__bar {
  display: block;
  width: 3px;
  height: var(--h, 50%);
  background: var(--mist);
  border-radius: 2px;
  transition: background var(--dur-fast);
}

.audio-player--playing .audio-player__bar {
  background: var(--vermilion);
  animation: waveform-dance 0.8s ease-in-out infinite alternate;
  animation-delay: calc(var(--i, 0) * 60ms);
}

@keyframes waveform-dance {
  to { height: 90%; }
}
```

```js
const speeds = [0.75, 1, 1.25, 1.5];
let speedIndex = 1;

document.getElementById('speed-toggle')?.addEventListener('click', function() {
  speedIndex = (speedIndex + 1) % speeds.length;
  this.textContent = speeds[speedIndex] + '×';
});

function speakText(text, lang = 'zh-CN', rate = 1) {
  if (!window.speechSynthesis) return;
  const utt = new SpeechSynthesisUtterance(text);
  utt.lang = lang;
  utt.rate = rate;
  speechSynthesis.speak(utt);
}
```

---

## 14 · Flashcard Viewer

Modo tarjeta volteada para estudio activo.

```html
<section class="flashcard-viewer" aria-label="Modo flashcard">
  <div class="flashcard" id="flashcard"
       role="button" tabindex="0"
       aria-label="Tarjeta flashcard. Presiona Enter o clic para voltear."
       data-flipped="false">
    <div class="flashcard__inner">

      <!-- Front -->
      <div class="flashcard__face flashcard__face--front">
        <span class="flashcard__char" lang="zh">爱</span>
        <p class="flashcard__prompt">¿Qué significa este carácter?</p>
      </div>

      <!-- Back -->
      <div class="flashcard__face flashcard__face--back">
        <div class="flashcard__reading-wrap">
          <span class="reading-badge">
            <span class="reading-badge__pinyin">ài</span>
          </span>
        </div>
        <span class="flashcard__char flashcard__char--sm" lang="zh">爱</span>
        <p class="flashcard__answer">amar, amor</p>
        <p class="flashcard__explanation">
          La forma simplificada eliminó el componente 心…
        </p>
      </div>

    </div>
  </div>

  <!-- Navigation -->
  <div class="flashcard-viewer__nav">
    <button class="btn btn--ghost" id="fc-prev"
            aria-label="Tarjeta anterior">← Anterior</button>
    <span class="flashcard-viewer__counter" aria-live="polite">
      <strong>2</strong> / 5
    </span>
    <button class="btn btn--primary" id="fc-next"
            aria-label="Siguiente tarjeta">Siguiente →</button>
  </div>

  <!-- Rating (visible post-flip) -->
  <div class="flashcard-viewer__rating" id="fc-rating" hidden>
    <p class="flashcard-viewer__rating-label">¿Qué tan bien lo sabías?</p>
    <div class="flashcard-viewer__rating-btns">
      <button class="btn btn--ghost btn--sm rating-btn" data-score="1">😕 Difícil</button>
      <button class="btn btn--ghost btn--sm rating-btn" data-score="3">🤔 Regular</button>
      <button class="btn btn--ghost btn--sm rating-btn" data-score="5">✅ Fácil</button>
    </div>
  </div>
</section>
```

```css
.flashcard-viewer {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
  padding: 2rem 0;
}

.flashcard {
  width: 340px;
  height: 440px;
  perspective: 1000px;
  cursor: pointer;
}

.flashcard__inner {
  width: 100%;
  height: 100%;
  position: relative;
  transform-style: preserve-3d;
  transition: transform 0.6s var(--ease-ink);
}

.flashcard[data-flipped="true"] .flashcard__inner {
  transform: rotateY(180deg);
}

.flashcard__face {
  position: absolute;
  inset: 0;
  backface-visibility: hidden;
  border-radius: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1.25rem;
  padding: 2rem;
}

.flashcard__face--front {
  background: linear-gradient(145deg, var(--surface-raised), #FDF6E8);
  border: 1.5px solid var(--mist);
  box-shadow: 0 12px 48px var(--shadow-ink);
}

.flashcard__face--back {
  background: linear-gradient(145deg, var(--ink-black), #2A1A1A);
  transform: rotateY(180deg);
  color: var(--rice-white);
}

.flashcard__char {
  font-family: var(--font-cjk);
  font-size: 5rem;
  line-height: 1;
}

.flashcard__char--sm { font-size: 2.5rem; }

.flashcard__prompt {
  font-size: 0.9rem;
  color: var(--stone-gray);
  text-align: center;
}

.flashcard__answer {
  font-size: 1.5rem;
  font-family: var(--font-display);
  font-weight: 700;
  color: var(--gold-leaf);
}

.flashcard__explanation {
  font-size: 0.8rem;
  line-height: 1.6;
  text-align: center;
  opacity: 0.7;
}

.flashcard-viewer__nav {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.flashcard-viewer__counter { font-size: 0.9rem; color: var(--stone-gray); }

.flashcard-viewer__rating { text-align: center; }

.flashcard-viewer__rating-label {
  font-size: 0.85rem;
  color: var(--stone-gray);
  margin-bottom: 0.75rem;
}

.flashcard-viewer__rating-btns {
  display: flex;
  gap: 0.5rem;
  justify-content: center;
}
```

```js
const flashcard = document.getElementById('flashcard');
const ratingPanel = document.getElementById('fc-rating');

flashcard.addEventListener('click', () => {
  const isFlipped = flashcard.dataset.flipped === 'true';
  flashcard.dataset.flipped = !isFlipped;
  if (!isFlipped) ratingPanel.hidden = false;
});

flashcard.addEventListener('keydown', e => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    flashcard.click();
  }
});
```

---

## 15 · Quiz Module

Módulo de preguntas de opción múltiple.

```html
<section class="quiz" aria-label="Módulo de quiz">
  <div class="quiz__progress">
    <div class="progress-bar">
      <div class="progress-bar__fill" style="--pct: 40%"
           role="progressbar" aria-valuenow="40"
           aria-valuemin="0" aria-valuemax="100"
           aria-label="Progreso: 40%"></div>
    </div>
    <span class="quiz__step">2 / 5</span>
  </div>

  <div class="quiz__question-wrap">
    <p class="quiz__category">Significado</p>
    <h2 class="quiz__question">¿Qué significa <span lang="zh" class="quiz__target">学</span>?</h2>
  </div>

  <ul class="quiz__options" role="list">
    <li>
      <button class="quiz__option" data-correct="false">yo, me</button>
    </li>
    <li>
      <button class="quiz__option" data-correct="false">amar, amor</button>
    </li>
    <li>
      <button class="quiz__option" data-correct="true">estudiar, aprender</button>
    </li>
    <li>
      <button class="quiz__option" data-correct="false">centro, China</button>
    </li>
  </ul>

  <div class="quiz__feedback" id="quiz-feedback" hidden>
    <div class="quiz__feedback-icon">✅</div>
    <p class="quiz__feedback-text">¡Correcto! 学 significa "estudiar, aprender".</p>
  </div>
</section>
```

```css
.quiz {
  max-width: 560px;
  margin: 0 auto;
}

.quiz__progress {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 2rem;
}

.quiz__step { font-size: 0.8rem; color: var(--stone-gray); flex-shrink: 0; }

.quiz__category {
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--vermilion);
  margin-bottom: 0.5rem;
}

.quiz__question {
  font-family: var(--font-display);
  font-size: 1.6rem;
  font-weight: 700;
  margin-bottom: 2rem;
  line-height: 1.3;
}

.quiz__target {
  font-family: var(--font-cjk);
  color: var(--vermilion);
  font-size: 2rem;
}

.quiz__options {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  list-style: none;
  padding: 0;
}

.quiz__option {
  width: 100%;
  text-align: left;
  padding: 1rem 1.25rem;
  border: 1.5px solid var(--mist);
  border-radius: 12px;
  background: var(--surface-raised);
  font-size: 0.95rem;
  cursor: pointer;
  transition: border-color var(--dur-fast), background var(--dur-fast),
              transform var(--dur-fast) var(--ease-spring);
}

.quiz__option:hover {
  border-color: var(--stone-gray);
  transform: translateX(4px);
}

.quiz__option--correct {
  border-color: #22C55E;
  background: rgba(34,197,94,0.08);
  color: #166534;
}

.quiz__option--wrong {
  border-color: var(--vermilion);
  background: var(--glow-vermilion);
  color: var(--vermilion);
  animation: shake 0.3s ease;
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-8px); }
  75% { transform: translateX(8px); }
}

.quiz__feedback {
  margin-top: 1.5rem;
  padding: 1rem 1.25rem;
  background: rgba(34,197,94,0.08);
  border: 1px solid #22C55E;
  border-radius: 10px;
  display: flex;
  align-items: center;
  gap: 0.75rem;
}
```

---

## 16 · Progress Bar

```html
<div class="progress-bar" aria-label="Progreso">
  <div class="progress-bar__fill"
       style="--pct: 60%"
       role="progressbar"
       aria-valuenow="60" aria-valuemin="0" aria-valuemax="100">
  </div>
</div>
```

```css
.progress-bar {
  height: 6px;
  background: var(--mist);
  border-radius: 100px;
  overflow: hidden;
  flex: 1;
}

.progress-bar__fill {
  height: 100%;
  width: var(--pct, 0%);
  background: linear-gradient(90deg, var(--vermilion), var(--gold-leaf));
  border-radius: 100px;
  transition: width 0.5s var(--ease-ink);
}
```

---

## 17 · Stats Dashboard

Panel de estadísticas de aprendizaje.

```html
<section class="stats-dashboard" aria-label="Estadísticas de estudio">
  <h2 class="section-title">Tu progreso</h2>
  <div class="stats-grid">

    <div class="stat-card">
      <span class="stat-card__icon" aria-hidden="true">📖</span>
      <span class="stat-card__value">47</span>
      <span class="stat-card__label">Caracteres estudiados</span>
    </div>

    <div class="stat-card stat-card--accent">
      <span class="stat-card__icon" aria-hidden="true">🔥</span>
      <span class="stat-card__value">12</span>
      <span class="stat-card__label">Días seguidos</span>
    </div>

    <div class="stat-card">
      <span class="stat-card__icon" aria-hidden="true">⚡</span>
      <span class="stat-card__value">88<small>%</small></span>
      <span class="stat-card__label">Tasa de acierto</span>
    </div>

    <div class="stat-card">
      <span class="stat-card__icon" aria-hidden="true">⏱</span>
      <span class="stat-card__value">2.4<small>h</small></span>
      <span class="stat-card__label">Tiempo esta semana</span>
    </div>

  </div>
</section>
```

```css
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 1rem;
}

.stat-card {
  background: var(--surface-raised);
  border: 1px solid var(--mist);
  border-radius: 14px;
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.stat-card--accent {
  background: var(--ink-black);
  border-color: transparent;
  color: var(--rice-white);
}

.stat-card__icon { font-size: 1.5rem; }

.stat-card__value {
  font-family: var(--font-display);
  font-size: 2rem;
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.03em;
  color: var(--vermilion);
}

.stat-card--accent .stat-card__value { color: var(--gold-leaf); }

.stat-card__value small { font-size: 1rem; }

.stat-card__label { font-size: 0.78rem; color: var(--stone-gray); }
.stat-card--accent .stat-card__label { color: rgba(245,240,232,0.6); }
```

---

## 18 · Search Bar

```html
<div class="search-bar" role="search">
  <label for="main-search" class="visually-hidden">Buscar frases o caracteres</label>
  <svg class="search-bar__icon" aria-hidden="true" ...></svg>
  <input type="search" id="main-search" class="search-bar__input"
         placeholder="Buscar frase, carácter o pinyin…"
         autocomplete="off" spellcheck="false" />
  <kbd class="search-bar__shortcut" aria-hidden="true">⌘K</kbd>
</div>
```

```css
.search-bar {
  position: relative;
  display: flex;
  align-items: center;
}

.search-bar__icon {
  position: absolute;
  left: 0.9rem;
  width: 18px;
  color: var(--stone-gray);
  pointer-events: none;
}

.search-bar__input {
  width: 100%;
  padding: 0.6rem 2.5rem 0.6rem 2.5rem;
  border: 1.5px solid var(--mist);
  border-radius: 10px;
  background: var(--surface-raised);
  font-size: 0.9rem;
  font-family: var(--font-body);
  color: var(--ink-black);
  transition: border-color var(--dur-fast), box-shadow var(--dur-fast);
  outline: none;
}

.search-bar__input:focus {
  border-color: var(--vermilion);
  box-shadow: 0 0 0 3px var(--glow-vermilion);
}

.search-bar__shortcut {
  position: absolute;
  right: 0.75rem;
  font-size: 0.7rem;
  color: var(--stone-gray);
  background: var(--mist);
  border-radius: 4px;
  padding: 2px 5px;
  font-family: var(--font-mono);
}
```

---

## 19 · Language Selector

```html
<div class="lang-selector" role="group" aria-label="Selección de idioma">
  <div class="lang-selector__pair">
    <select class="select" id="source-lang" aria-label="Idioma fuente">
      <option value="zh" selected>🇨🇳 Chino (ZH)</option>
      <option value="ja">🇯🇵 Japonés (JA)</option>
      <option value="ko">🇰🇷 Coreano (KO)</option>
      <option value="ar">🇸🇦 Árabe (AR)</option>
    </select>
    <button class="lang-selector__swap icon-btn"
            aria-label="Intercambiar idiomas">⇄</button>
    <select class="select" id="target-lang" aria-label="Idioma destino">
      <option value="es" selected>🇪🇸 Español (ES)</option>
      <option value="en">🇬🇧 Inglés (EN)</option>
      <option value="fr">🇫🇷 Francés (FR)</option>
    </select>
  </div>
</div>
```

```css
.lang-selector__pair {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.lang-selector__swap {
  flex-shrink: 0;
  font-size: 1.1rem;
  transition: transform var(--dur-base) var(--ease-spring);
}

.lang-selector__swap:hover { transform: rotate(180deg) scaleX(-1); }
```

---

## 20 · Theme Toggle

```html
<button class="theme-toggle" id="theme-toggle"
        aria-label="Cambiar a modo oscuro" aria-pressed="false">
  <span class="theme-toggle__track" aria-hidden="true">
    <span class="theme-toggle__thumb">
      <svg class="icon theme-toggle__icon--sun" ...>☀️</svg>
      <svg class="icon theme-toggle__icon--moon" hidden ...>🌙</svg>
    </span>
  </span>
</button>
```

```css
.theme-toggle__track {
  display: flex;
  width: 48px;
  height: 26px;
  background: var(--mist);
  border-radius: 100px;
  padding: 3px;
  transition: background var(--dur-base);
  cursor: pointer;
}

.theme-toggle[aria-pressed="true"] .theme-toggle__track {
  background: var(--ink-black);
}

.theme-toggle__thumb {
  width: 20px;
  height: 20px;
  background: var(--surface-raised);
  border-radius: 50%;
  transition: transform var(--dur-base) var(--ease-spring);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
}

.theme-toggle[aria-pressed="true"] .theme-toggle__thumb {
  transform: translateX(22px);
}
```

```js
const themeToggle = document.getElementById('theme-toggle');
const root = document.documentElement;

themeToggle.addEventListener('click', () => {
  const isDark = root.dataset.theme === 'dark';
  root.dataset.theme = isDark ? 'light' : 'dark';
  themeToggle.setAttribute('aria-pressed', !isDark);
  themeToggle.setAttribute('aria-label',
    isDark ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro');
  localStorage.setItem('theme', isDark ? 'light' : 'dark');
});

// Dark mode CSS vars override
[data-theme="dark"] {
  --surface:        var(--dm-bg);
  --surface-raised: var(--dm-surface);
  --ink-black:      var(--dm-text);
  --mist:           var(--dm-mist);
}
```

---

## 21 · Breadcrumb

```html
<nav class="breadcrumb" aria-label="Ruta de navegación">
  <ol>
    <li><a href="/" class="breadcrumb__link">Inicio</a></li>
    <li aria-hidden="true" class="breadcrumb__sep">/</li>
    <li><a href="/learn" class="breadcrumb__link">Aprender</a></li>
    <li aria-hidden="true" class="breadcrumb__sep">/</li>
    <li aria-current="page" class="breadcrumb__current">frase_001</li>
  </ol>
</nav>
```

```css
.breadcrumb ol {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  list-style: none;
  padding: 0;
  font-size: 0.8rem;
}

.breadcrumb__link {
  color: var(--stone-gray);
  text-decoration: none;
  transition: color var(--dur-fast);
}

.breadcrumb__link:hover { color: var(--vermilion); }

.breadcrumb__sep { color: var(--mist); }

.breadcrumb__current {
  color: var(--ink-black);
  font-weight: 600;
  font-family: var(--font-mono);
  font-size: 0.75rem;
}
```

---

## 22 · Tabs

```html
<div class="tabs" role="tablist" aria-label="Secciones de estudio">
  <button class="tab" role="tab" id="tab-tokens"
          aria-selected="true" aria-controls="panel-tokens">
    Caracteres
  </button>
  <button class="tab" role="tab" id="tab-words"
          aria-selected="false" aria-controls="panel-words">
    Palabras
  </button>
  <button class="tab" role="tab" id="tab-flashcard"
          aria-selected="false" aria-controls="panel-flashcard">
    Flashcards
  </button>
  <button class="tab" role="tab" id="tab-quiz"
          aria-selected="false" aria-controls="panel-quiz">
    Quiz
  </button>
  <div class="tabs__indicator" aria-hidden="true"></div>
</div>

<div id="panel-tokens" role="tabpanel" aria-labelledby="tab-tokens">…</div>
<div id="panel-words"  role="tabpanel" aria-labelledby="tab-words" hidden>…</div>
```

```css
.tabs {
  display: flex;
  position: relative;
  border-bottom: 2px solid var(--mist);
  gap: 0;
  margin-bottom: 2rem;
}

.tab {
  padding: 0.75rem 1.25rem;
  border: none;
  background: none;
  font-size: 0.88rem;
  font-weight: 500;
  color: var(--stone-gray);
  cursor: pointer;
  transition: color var(--dur-fast);
  position: relative;
}

.tab[aria-selected="true"] { color: var(--ink-black); font-weight: 600; }

.tabs__indicator {
  position: absolute;
  bottom: -2px;
  height: 2px;
  background: var(--vermilion);
  border-radius: 2px 2px 0 0;
  transition: left var(--dur-base) var(--ease-ink),
              width var(--dur-base) var(--ease-ink);
}
```

```js
function initTabs() {
  const tabs = document.querySelectorAll('[role="tab"]');
  const indicator = document.querySelector('.tabs__indicator');

  function moveIndicator(tab) {
    indicator.style.left  = tab.offsetLeft + 'px';
    indicator.style.width = tab.offsetWidth + 'px';
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => {
        t.setAttribute('aria-selected', 'false');
        document.getElementById(t.getAttribute('aria-controls')).hidden = true;
      });
      tab.setAttribute('aria-selected', 'true');
      document.getElementById(tab.getAttribute('aria-controls')).hidden = false;
      moveIndicator(tab);
    });
  });

  // Init position
  moveIndicator(document.querySelector('[aria-selected="true"]'));
}
```

---

## 23 · Modal

```html
<div class="modal" id="example-modal"
     role="dialog" aria-modal="true"
     aria-labelledby="modal-title" hidden>
  <div class="modal__backdrop"></div>
  <div class="modal__container">
    <div class="modal__header">
      <h2 class="modal__title" id="modal-title">Título del Modal</h2>
      <button class="icon-btn modal__close" aria-label="Cerrar">✕</button>
    </div>
    <div class="modal__body">
      <p>Contenido del modal…</p>
    </div>
    <div class="modal__footer">
      <button class="btn btn--ghost modal__cancel">Cancelar</button>
      <button class="btn btn--primary modal__confirm">Confirmar</button>
    </div>
  </div>
</div>
```

```css
.modal {
  position: fixed;
  inset: 0;
  z-index: 500;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
}

.modal[hidden] { display: none; }

.modal__backdrop {
  position: absolute;
  inset: 0;
  background: rgba(13,13,13,0.55);
  backdrop-filter: blur(6px);
  animation: fade-in var(--dur-base);
}

.modal__container {
  position: relative;
  width: 100%;
  max-width: 480px;
  background: var(--surface-raised);
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 24px 80px rgba(13,13,13,0.3);
  animation: modal-enter var(--dur-base) var(--ease-spring);
}

@keyframes modal-enter {
  from { opacity: 0; transform: scale(0.92) translateY(20px); }
  to   { opacity: 1; transform: scale(1) translateY(0); }
}

.modal__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.5rem;
  border-bottom: 1px solid var(--mist);
}

.modal__title {
  font-family: var(--font-display);
  font-size: 1.2rem;
  font-weight: 700;
}

.modal__body { padding: 1.5rem; }

.modal__footer {
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
  padding: 1rem 1.5rem;
  border-top: 1px solid var(--mist);
}
```

---

## 24 · Drawer / Sheet

*(Ver Componente 12 — Explanation Drawer para implementación completa)*

Variación bottom sheet para mobile:

```css
@media (max-width: 640px) {
  .drawer { justify-content: flex-end; flex-direction: column; }
  .drawer__panel {
    width: 100%;
    height: 90vh;
    border-radius: 20px 20px 0 0;
    animation: slide-in-bottom var(--dur-base) var(--ease-ink);
  }
}

@keyframes slide-in-bottom {
  from { transform: translateY(100%); }
  to   { transform: translateY(0); }
}
```

---

## 25 · Toast Notification

```html
<!-- Contenedor en body -->
<div id="toast-region" class="toast-region"
     role="alert" aria-live="polite" aria-atomic="false"></div>

<!-- Template de toast (generado por JS) -->
<div class="toast toast--success" role="status">
  <svg class="icon toast__icon" ...></svg>
  <p class="toast__message">JSON cargado correctamente</p>
  <button class="icon-btn toast__close" aria-label="Cerrar notificación">✕</button>
</div>
```

```css
.toast-region {
  position: fixed;
  bottom: 1.5rem;
  right: 1.5rem;
  z-index: 600;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  pointer-events: none;
}

.toast {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.9rem 1.2rem;
  background: var(--ink-black);
  color: var(--rice-white);
  border-radius: 12px;
  font-size: 0.88rem;
  font-weight: 500;
  box-shadow: 0 8px 32px rgba(13,13,13,0.4);
  pointer-events: auto;
  min-width: 280px;
  max-width: 380px;
  animation: toast-enter 0.3s var(--ease-spring) forwards;
}

.toast--success .toast__icon { color: #22C55E; }
.toast--error   .toast__icon { color: var(--vermilion); }
.toast--info    .toast__icon { color: var(--gold-leaf); }

@keyframes toast-enter {
  from { opacity: 0; transform: translateX(40px) scale(0.9); }
  to   { opacity: 1; transform: translateX(0) scale(1); }
}

@keyframes toast-exit {
  to { opacity: 0; transform: translateX(40px) scale(0.9); }
}

.toast.exiting { animation: toast-exit 0.25s var(--ease-ink) forwards; }

.toast__close { margin-left: auto; color: rgba(245,240,232,0.5); }
```

```js
function showToast(message, type = 'info', duration = 4000) {
  const region = document.getElementById('toast-region');
  const toast = document.createElement('div');
  toast.className = `toast toast--${type}`;
  toast.innerHTML = `
    <svg class="icon toast__icon" ...></svg>
    <p class="toast__message">${message}</p>
    <button class="icon-btn toast__close" aria-label="Cerrar">✕</button>
  `;
  region.appendChild(toast);

  const dismiss = () => {
    toast.classList.add('exiting');
    toast.addEventListener('animationend', () => toast.remove(), { once: true });
  };

  toast.querySelector('.toast__close').addEventListener('click', dismiss);
  setTimeout(dismiss, duration);
}
```

---

## 26 · Tooltip

```html
<span class="tooltip-wrap">
  <button class="icon-btn" aria-describedby="tip-1">ℹ</button>
  <span class="tooltip" id="tip-1" role="tooltip">
    Este es un tooltip con información adicional.
  </span>
</span>
```

```css
.tooltip-wrap { position: relative; display: inline-flex; }

.tooltip {
  position: absolute;
  bottom: calc(100% + 8px);
  left: 50%;
  transform: translateX(-50%) scale(0.9);
  background: var(--ink-black);
  color: var(--rice-white);
  font-size: 0.75rem;
  line-height: 1.4;
  padding: 0.4rem 0.75rem;
  border-radius: 6px;
  white-space: nowrap;
  pointer-events: none;
  opacity: 0;
  transition: opacity var(--dur-fast), transform var(--dur-fast) var(--ease-spring);
  z-index: 100;
}

.tooltip::after {
  content: '';
  position: absolute;
  top: 100%; left: 50%;
  transform: translateX(-50%);
  border: 5px solid transparent;
  border-top-color: var(--ink-black);
}

.tooltip-wrap:hover .tooltip,
.tooltip-wrap:focus-within .tooltip {
  opacity: 1;
  transform: translateX(-50%) scale(1);
}
```

---

## 27 · Popover

```html
<div class="popover-wrap">
  <button class="btn btn--ghost btn--sm" id="pop-trigger"
          aria-expanded="false" aria-controls="pop-content">
    Más opciones
  </button>
  <div class="popover" id="pop-content" role="dialog"
       aria-label="Opciones adicionales" hidden>
    <ul class="popover__list">
      <li><button class="popover__item">Editar</button></li>
      <li><button class="popover__item">Duplicar</button></li>
      <li><button class="popover__item popover__item--danger">Eliminar</button></li>
    </ul>
  </div>
</div>
```

```css
.popover-wrap { position: relative; display: inline-flex; }

.popover {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  min-width: 180px;
  background: var(--surface-raised);
  border: 1px solid var(--mist);
  border-radius: 12px;
  box-shadow: 0 8px 32px var(--shadow-ink);
  z-index: 200;
  overflow: hidden;
  animation: popover-enter var(--dur-fast) var(--ease-spring);
}

.popover[hidden] { display: none; }

@keyframes popover-enter {
  from { opacity: 0; transform: translateY(-6px) scale(0.95); }
  to   { opacity: 1; transform: translateY(0) scale(1); }
}

.popover__list { list-style: none; padding: 0.4rem; }

.popover__item {
  display: block;
  width: 100%;
  text-align: left;
  padding: 0.55rem 0.9rem;
  border-radius: 8px;
  font-size: 0.875rem;
  cursor: pointer;
  transition: background var(--dur-fast);
  border: none;
  background: none;
  color: var(--ink-black);
}

.popover__item:hover { background: rgba(0,0,0,0.05); }

.popover__item--danger { color: var(--vermilion); }
.popover__item--danger:hover { background: var(--glow-vermilion); }
```

---

## 28 · Accordion

```html
<div class="accordion">
  <details class="accordion__item">
    <summary class="accordion__header">
      <span>¿Cómo funciona el JSON?</span>
      <svg class="accordion__chevron" aria-hidden="true" ...></svg>
    </summary>
    <div class="accordion__body">
      <p>El JSON debe contener los campos…</p>
    </div>
  </details>
  <details class="accordion__item">
    <summary class="accordion__header">
      <span>¿Qué idiomas están soportados?</span>
      <svg class="accordion__chevron" aria-hidden="true" ...></svg>
    </summary>
    <div class="accordion__body">
      <p>Cualquier par de idiomas…</p>
    </div>
  </details>
</div>
```

```css
.accordion { border: 1px solid var(--mist); border-radius: 12px; overflow: hidden; }

.accordion__item { border-bottom: 1px solid var(--mist); }
.accordion__item:last-child { border-bottom: none; }

.accordion__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 1.25rem;
  cursor: pointer;
  font-weight: 500;
  font-size: 0.9rem;
  list-style: none;
  user-select: none;
  transition: background var(--dur-fast);
}

.accordion__header:hover { background: rgba(0,0,0,0.03); }

.accordion__chevron {
  width: 16px;
  flex-shrink: 0;
  transition: transform var(--dur-base) var(--ease-ink);
}

.accordion__item[open] .accordion__chevron { transform: rotate(180deg); }

.accordion__body { padding: 0 1.25rem 1.25rem; font-size: 0.875rem; line-height: 1.7; color: var(--stone-gray); }
```

---

## 29 · Badge

```html
<!-- Variantes -->
<span class="badge">Nuevo</span>
<span class="badge badge--muted">5</span>
<span class="badge badge--info">ZH</span>
<span class="badge badge--success">✓ Aprendido</span>
<span class="badge badge--warning">Pendiente</span>
<span class="badge badge--lang">ES</span>
```

```css
.badge {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.2rem 0.6rem;
  border-radius: 100px;
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  background: var(--glow-vermilion);
  color: var(--vermilion);
  border: 1px solid transparent;
  white-space: nowrap;
}

.badge--muted    { background: var(--mist); color: var(--stone-gray); }
.badge--info     { background: rgba(99,179,237,0.15); color: #2C7DB6; }
.badge--success  { background: rgba(34,197,94,0.1); color: #166534; }
.badge--warning  { background: rgba(201,150,59,0.12); color: #92641B; }
.badge--lang     {
  font-family: var(--font-mono);
  font-size: 0.65rem;
  background: var(--ink-black);
  color: var(--rice-white);
  border-radius: 4px;
  padding: 0.15rem 0.4rem;
}
```

---

## 30 · Button

```html
<!-- Variantes completas -->
<button class="btn btn--primary">Primario</button>
<button class="btn btn--secondary">Secundario</button>
<button class="btn btn--ghost">Ghost</button>
<button class="btn btn--danger">Peligro</button>
<button class="btn btn--primary btn--sm">Pequeño</button>
<button class="btn btn--primary btn--lg">Grande</button>
<button class="btn btn--primary btn--full">Ancho completo</button>
<button class="btn btn--primary" disabled>Deshabilitado</button>
<button class="btn btn--primary btn--loading" aria-busy="true">
  <span class="btn__spinner" aria-hidden="true"></span>
  Cargando…
</button>
```

```css
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.6rem 1.25rem;
  border-radius: 10px;
  font-size: 0.9rem;
  font-weight: 600;
  font-family: var(--font-body);
  cursor: pointer;
  border: 1.5px solid transparent;
  transition: background var(--dur-fast), transform var(--dur-fast) var(--ease-spring),
              box-shadow var(--dur-fast), opacity var(--dur-fast);
  text-decoration: none;
  white-space: nowrap;
  position: relative;
  overflow: hidden;
}

.btn::before {
  content: '';
  position: absolute;
  inset: 0;
  background: white;
  opacity: 0;
  transition: opacity var(--dur-fast);
}

.btn:hover::before { opacity: 0.08; }
.btn:active { transform: scale(0.97); }
.btn:disabled { opacity: 0.45; cursor: not-allowed; pointer-events: none; }
.btn:focus-visible { outline: 2px solid var(--vermilion); outline-offset: 2px; }

.btn--primary {
  background: var(--vermilion);
  color: white;
  box-shadow: 0 2px 12px var(--glow-vermilion);
}

.btn--primary:hover { box-shadow: 0 4px 20px var(--glow-vermilion); }

.btn--secondary {
  background: var(--ink-black);
  color: var(--rice-white);
}

.btn--ghost {
  background: transparent;
  border-color: var(--mist);
  color: var(--stone-gray);
}

.btn--ghost:hover { border-color: var(--stone-gray); color: var(--ink-black); }

.btn--danger {
  background: transparent;
  border-color: var(--vermilion);
  color: var(--vermilion);
}

.btn--danger:hover { background: var(--glow-vermilion); }

.btn--sm { padding: 0.4rem 0.8rem; font-size: 0.8rem; border-radius: 8px; }
.btn--xs { padding: 0.25rem 0.6rem; font-size: 0.75rem; border-radius: 6px; }
.btn--lg { padding: 0.85rem 1.75rem; font-size: 1rem; border-radius: 12px; }
.btn--full { width: 100%; }

.btn__spinner {
  width: 14px; height: 14px;
  border: 2px solid rgba(255,255,255,0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}

@keyframes spin { to { transform: rotate(360deg); } }
```

---

## 31 · Icon Button

```html
<button class="icon-btn" aria-label="Acción descriptiva">
  <svg class="icon" width="20" height="20" ...></svg>
</button>
```

```css
.icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px; height: 36px;
  border-radius: 8px;
  border: none;
  background: none;
  cursor: pointer;
  color: var(--stone-gray);
  transition: background var(--dur-fast), color var(--dur-fast),
              transform var(--dur-fast) var(--ease-spring);
  position: relative;
  flex-shrink: 0;
}

.icon-btn:hover {
  background: rgba(0,0,0,0.06);
  color: var(--ink-black);
}

.icon-btn:active { transform: scale(0.9); }

.icon-btn:focus-visible {
  outline: 2px solid var(--vermilion);
  outline-offset: 2px;
}

.icon { width: 20px; height: 20px; flex-shrink: 0; }
```

---

## 32 · Input Text

```html
<div class="field">
  <label class="field__label" for="input-ex">Etiqueta</label>
  <div class="field__control">
    <svg class="field__icon" aria-hidden="true" ...></svg>
    <input type="text" id="input-ex" class="input"
           placeholder="Escribe aquí…"
           autocomplete="off" />
  </div>
  <p class="field__hint">Texto de ayuda opcional</p>
  <p class="field__error" id="input-ex-error" hidden>Mensaje de error</p>
</div>
```

```css
.field { display: flex; flex-direction: column; gap: 0.4rem; }

.field__label {
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--ink-black);
}

.field__control { position: relative; }

.field__icon {
  position: absolute;
  left: 0.85rem;
  top: 50%;
  transform: translateY(-50%);
  width: 16px;
  color: var(--stone-gray);
  pointer-events: none;
}

.input {
  width: 100%;
  padding: 0.65rem 0.9rem;
  border: 1.5px solid var(--mist);
  border-radius: 10px;
  background: var(--surface-raised);
  font-size: 0.9rem;
  font-family: var(--font-body);
  color: var(--ink-black);
  outline: none;
  transition: border-color var(--dur-fast), box-shadow var(--dur-fast);
}

.field__icon ~ .input { padding-left: 2.5rem; }

.input:focus {
  border-color: var(--vermilion);
  box-shadow: 0 0 0 3px var(--glow-vermilion);
}

.input[aria-invalid="true"] {
  border-color: var(--vermilion);
}

.field__hint { font-size: 0.78rem; color: var(--stone-gray); }
.field__error { font-size: 0.78rem; color: var(--vermilion); }
```

---

## 33 · Textarea

```html
<div class="field">
  <label class="field__label" for="textarea-ex">Notas personales</label>
  <textarea id="textarea-ex" class="input textarea"
            placeholder="Escribe tus notas sobre esta frase…"
            rows="4" maxlength="500"></textarea>
  <p class="field__hint">
    <span id="char-count">0</span> / 500
  </p>
</div>
```

```css
.textarea {
  resize: vertical;
  min-height: 100px;
  line-height: 1.6;
}
```

---

## 34 · Select / Dropdown

```html
<div class="field">
  <label class="field__label" for="select-ex">Modo de estudio</label>
  <div class="select-wrap">
    <select id="select-ex" class="select">
      <option value="">Selecciona una opción…</option>
      <option value="flashcard">Flashcards</option>
      <option value="quiz">Quiz</option>
      <option value="read">Solo lectura</option>
    </select>
    <svg class="select-wrap__chevron" aria-hidden="true" ...></svg>
  </div>
</div>
```

```css
.select-wrap {
  position: relative;
  display: flex;
}

.select {
  appearance: none;
  width: 100%;
  padding: 0.65rem 2.5rem 0.65rem 0.9rem;
  border: 1.5px solid var(--mist);
  border-radius: 10px;
  background: var(--surface-raised);
  font-size: 0.9rem;
  font-family: var(--font-body);
  color: var(--ink-black);
  cursor: pointer;
  outline: none;
  transition: border-color var(--dur-fast);
}

.select:focus { border-color: var(--vermilion); box-shadow: 0 0 0 3px var(--glow-vermilion); }

.select-wrap__chevron {
  position: absolute;
  right: 0.85rem;
  top: 50%;
  transform: translateY(-50%);
  width: 16px;
  pointer-events: none;
  color: var(--stone-gray);
}
```

---

## 35 · Checkbox

```html
<label class="checkbox">
  <input type="checkbox" class="checkbox__input" id="cb-ex" />
  <span class="checkbox__box" aria-hidden="true"></span>
  <span class="checkbox__label">Marcar como aprendido</span>
</label>
```

```css
.checkbox {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  cursor: pointer;
  user-select: none;
}

.checkbox__input { position: absolute; opacity: 0; width: 0; height: 0; }

.checkbox__box {
  width: 18px; height: 18px;
  border: 1.5px solid var(--mist);
  border-radius: 5px;
  background: var(--surface-raised);
  flex-shrink: 0;
  transition: border-color var(--dur-fast), background var(--dur-fast);
  display: flex;
  align-items: center;
  justify-content: center;
}

.checkbox__box::after {
  content: '';
  width: 10px; height: 6px;
  border-left: 2px solid white;
  border-bottom: 2px solid white;
  transform: rotate(-45deg) scale(0);
  transition: transform var(--dur-fast) var(--ease-spring);
}

.checkbox__input:checked ~ .checkbox__box {
  background: var(--vermilion);
  border-color: var(--vermilion);
}

.checkbox__input:checked ~ .checkbox__box::after {
  transform: rotate(-45deg) scale(1);
}

.checkbox__label { font-size: 0.9rem; color: var(--ink-black); }
```

---

## 36 · Radio Group

```html
<fieldset class="radio-group">
  <legend class="radio-group__legend">Tipo de quiz</legend>
  <label class="radio">
    <input type="radio" name="quiz-type" value="meaning" class="radio__input" checked />
    <span class="radio__dot" aria-hidden="true"></span>
    <span class="radio__label">Por significado</span>
  </label>
  <label class="radio">
    <input type="radio" name="quiz-type" value="reading" class="radio__input" />
    <span class="radio__dot" aria-hidden="true"></span>
    <span class="radio__label">Por lectura</span>
  </label>
</fieldset>
```

```css
.radio-group { border: none; padding: 0; display: flex; flex-direction: column; gap: 0.5rem; }
.radio-group__legend { font-size: 0.82rem; font-weight: 600; margin-bottom: 0.5rem; }

.radio { display: inline-flex; align-items: center; gap: 0.6rem; cursor: pointer; }
.radio__input { position: absolute; opacity: 0; width: 0; height: 0; }

.radio__dot {
  width: 18px; height: 18px;
  border: 1.5px solid var(--mist);
  border-radius: 50%;
  background: var(--surface-raised);
  flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  transition: border-color var(--dur-fast);
}

.radio__dot::after {
  content: '';
  width: 8px; height: 8px;
  border-radius: 50%;
  background: var(--vermilion);
  transform: scale(0);
  transition: transform var(--dur-fast) var(--ease-spring);
}

.radio__input:checked ~ .radio__dot { border-color: var(--vermilion); }
.radio__input:checked ~ .radio__dot::after { transform: scale(1); }
.radio__label { font-size: 0.9rem; }
```

---

## 37 · Toggle Switch

```html
<label class="toggle">
  <input type="checkbox" class="toggle__input" id="toggle-pinyin" />
  <span class="toggle__track" aria-hidden="true">
    <span class="toggle__thumb"></span>
  </span>
  <span class="toggle__label">Mostrar pinyin</span>
</label>
```

```css
.toggle { display: inline-flex; align-items: center; gap: 0.75rem; cursor: pointer; }
.toggle__input { position: absolute; opacity: 0; width: 0; height: 0; }

.toggle__track {
  width: 44px; height: 24px;
  background: var(--mist);
  border-radius: 100px;
  padding: 2px;
  transition: background var(--dur-base);
  flex-shrink: 0;
}

.toggle__thumb {
  display: block;
  width: 20px; height: 20px;
  background: white;
  border-radius: 50%;
  box-shadow: 0 1px 4px rgba(0,0,0,0.2);
  transition: transform var(--dur-base) var(--ease-spring);
}

.toggle__input:checked ~ .toggle__track { background: var(--vermilion); }
.toggle__input:checked ~ .toggle__track .toggle__thumb { transform: translateX(20px); }
.toggle__label { font-size: 0.9rem; }
```

---

## 38 · Slider

```html
<div class="slider-wrap">
  <label class="field__label" for="speed-slider">
    Velocidad de reproducción: <output id="speed-out">1.0×</output>
  </label>
  <input type="range" id="speed-slider" class="slider"
         min="0.5" max="2" step="0.25" value="1"
         aria-label="Velocidad de reproducción" />
</div>
```

```css
.slider {
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
  height: 6px;
  background: var(--mist);
  border-radius: 100px;
  outline: none;
  cursor: pointer;
}

.slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 20px; height: 20px;
  border-radius: 50%;
  background: var(--vermilion);
  box-shadow: 0 2px 8px var(--glow-vermilion);
  transition: transform var(--dur-fast) var(--ease-spring);
}

.slider::-webkit-slider-thumb:hover { transform: scale(1.2); }

.slider:focus-visible {
  box-shadow: 0 0 0 3px var(--glow-vermilion);
  border-radius: 100px;
}
```

---

## 39 · Card

```html
<div class="card">
  <div class="card__header">
    <h3 class="card__title">Título de tarjeta</h3>
    <span class="badge">Nuevo</span>
  </div>
  <div class="card__body">
    <p>Contenido de la tarjeta…</p>
  </div>
  <div class="card__footer">
    <button class="btn btn--ghost btn--sm">Cancelar</button>
    <button class="btn btn--primary btn--sm">Aceptar</button>
  </div>
</div>
```

```css
.card {
  background: var(--surface-raised);
  border: 1px solid var(--mist);
  border-radius: 16px;
  overflow: hidden;
  transition: box-shadow var(--dur-base), transform var(--dur-fast);
}

.card:hover {
  box-shadow: 0 6px 24px var(--shadow-ink);
  transform: translateY(-2px);
}

.card__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.25rem;
  border-bottom: 1px solid var(--mist);
}

.card__title { font-weight: 600; font-size: 0.95rem; }
.card__body { padding: 1.25rem; font-size: 0.875rem; line-height: 1.7; color: var(--stone-gray); }

.card__footer {
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
  padding: 1rem 1.25rem;
  border-top: 1px solid var(--mist);
}
```

---

## 40 · Skeleton Loader

```html
<div class="skeleton-card" aria-busy="true" aria-label="Cargando contenido…">
  <div class="skeleton skeleton--circle"></div>
  <div class="skeleton-lines">
    <div class="skeleton skeleton--line" style="--w:70%"></div>
    <div class="skeleton skeleton--line" style="--w:45%"></div>
    <div class="skeleton skeleton--line" style="--w:90%"></div>
  </div>
</div>
```

```css
.skeleton {
  background: linear-gradient(90deg,
    var(--mist) 25%,
    rgba(214,208,196,0.5) 50%,
    var(--mist) 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s ease-in-out infinite;
  border-radius: 4px;
}

@keyframes shimmer {
  0%   { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

.skeleton--circle { width: 48px; height: 48px; border-radius: 50%; flex-shrink: 0; }

.skeleton--line {
  height: 14px;
  width: var(--w, 100%);
  margin-bottom: 0.5rem;
}

.skeleton-card {
  display: flex;
  gap: 1rem;
  padding: 1.25rem;
  border: 1px solid var(--mist);
  border-radius: 16px;
}

.skeleton-lines { flex: 1; display: flex; flex-direction: column; justify-content: center; }
```

---

## 41 · Empty State

```html
<div class="empty-state" aria-label="Sin contenido">
  <div class="empty-state__icon" aria-hidden="true">
    <span class="empty-state__char">语</span>
  </div>
  <h3 class="empty-state__title">Aún no hay frases</h3>
  <p class="empty-state__desc">
    Sube tu primer archivo JSON para empezar a aprender.
  </p>
  <button class="btn btn--primary">
    <svg class="icon" ...></svg>
    Subir JSON
  </button>
</div>
```

```css
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 4rem 2rem;
  gap: 1rem;
}

.empty-state__icon {
  width: 80px; height: 80px;
  border-radius: 20px;
  background: var(--glow-vermilion);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 0.5rem;
}

.empty-state__char {
  font-family: var(--font-cjk);
  font-size: 2.5rem;
  color: var(--vermilion);
  opacity: 0.6;
}

.empty-state__title {
  font-family: var(--font-display);
  font-size: 1.3rem;
  font-weight: 700;
}

.empty-state__desc {
  font-size: 0.9rem;
  color: var(--stone-gray);
  max-width: 320px;
  line-height: 1.6;
}
```

---

## 42 · Error State

```html
<div class="error-state" role="alert">
  <div class="error-state__icon" aria-hidden="true">⚠</div>
  <h3 class="error-state__title">JSON inválido</h3>
  <p class="error-state__desc">
    El archivo no cumple con el formato esperado.
    Verifica los campos requeridos.
  </p>
  <div class="error-state__actions">
    <button class="btn btn--ghost btn--sm" onclick="location.reload()">Recargar</button>
    <button class="btn btn--primary btn--sm" id="retry-upload">Intentar de nuevo</button>
  </div>
</div>
```

```css
.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 3rem 2rem;
  gap: 0.75rem;
  border: 1px solid var(--vermilion);
  border-radius: 16px;
  background: var(--glow-vermilion);
}

.error-state__icon {
  font-size: 2.5rem;
  color: var(--vermilion);
}

.error-state__title { font-weight: 700; font-size: 1.1rem; color: var(--vermilion); }
.error-state__desc { font-size: 0.875rem; color: var(--stone-gray); max-width: 320px; line-height: 1.6; }

.error-state__actions { display: flex; gap: 0.75rem; margin-top: 0.5rem; }
```

---

## 43 · Avatar

```html
<!-- Con imagen -->
<span class="avatar avatar--md" aria-label="Foto de perfil de Ana">
  <img src="/avatar.jpg" alt="" aria-hidden="true" />
</span>

<!-- Iniciales (fallback) -->
<span class="avatar avatar--md avatar--initials" aria-label="Usuario: Ana López">
  AL
</span>

<!-- Con indicador de estado -->
<span class="avatar avatar--md" aria-label="Ana López (en línea)">
  <img src="/avatar.jpg" alt="" />
  <span class="avatar__status avatar__status--online" aria-label="En línea"></span>
</span>
```

```css
.avatar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  overflow: visible;
  flex-shrink: 0;
  position: relative;
}

.avatar img {
  width: 100%; height: 100%;
  object-fit: cover;
  border-radius: 50%;
}

.avatar--xs { width: 24px; height: 24px; }
.avatar--sm { width: 32px; height: 32px; }
.avatar--md { width: 40px; height: 40px; }
.avatar--lg { width: 56px; height: 56px; }

.avatar--initials {
  background: var(--glow-vermilion);
  color: var(--vermilion);
  font-size: 0.7em;
  font-weight: 700;
  letter-spacing: 0.05em;
}

.avatar__status {
  position: absolute;
  bottom: 0; right: 0;
  width: 10px; height: 10px;
  border-radius: 50%;
  border: 2px solid var(--surface-raised);
}

.avatar__status--online  { background: #22C55E; }
.avatar__status--away    { background: var(--gold-leaf); }
.avatar__status--offline { background: var(--mist); }
```

---

## 44 · Tag / Chip

```html
<span class="tag">
  Chino
  <button class="tag__remove" aria-label="Eliminar etiqueta Chino">✕</button>
</span>
<span class="tag tag--blue">Principiante</span>
<span class="tag tag--green">Completado</span>
```

```css
.tag {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.25rem 0.6rem;
  background: var(--mist);
  color: var(--stone-gray);
  border-radius: 100px;
  font-size: 0.78rem;
  font-weight: 500;
}

.tag__remove {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 14px; height: 14px;
  border-radius: 50%;
  border: none;
  background: none;
  cursor: pointer;
  color: var(--stone-gray);
  font-size: 0.65rem;
  transition: background var(--dur-fast), color var(--dur-fast);
}

.tag__remove:hover { background: rgba(0,0,0,0.1); color: var(--ink-black); }

.tag--blue  { background: rgba(99,179,237,0.12); color: #2C7DB6; }
.tag--green { background: rgba(34,197,94,0.1); color: #166534; }
.tag--red   { background: var(--glow-vermilion); color: var(--vermilion); }
```

---

## 45 · Divider

```html
<!-- Horizontal -->
<hr class="divider" />

<!-- Con label -->
<div class="divider divider--labeled">
  <span>o</span>
</div>

<!-- Vertical -->
<span class="divider divider--vertical" role="separator" aria-orientation="vertical"></span>
```

```css
.divider {
  border: none;
  border-top: 1px solid var(--mist);
  margin: 1rem 0;
}

.divider--labeled {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: var(--stone-gray);
  font-size: 0.8rem;
}

.divider--labeled::before,
.divider--labeled::after {
  content: '';
  flex: 1;
  border-top: 1px solid var(--mist);
}

.divider--vertical {
  display: inline-block;
  width: 1px;
  height: 1em;
  background: var(--mist);
  margin: 0 0.5rem;
  vertical-align: middle;
}
```

---

## 46 · Footer

```html
<footer class="footer" id="main-footer" role="contentinfo">
  <div class="footer__inner">

    <!-- Brand -->
    <div class="footer__brand">
      <span class="footer__logo" aria-hidden="true">語</span>
      <p class="footer__tagline">
        Aprendizaje profundo, un carácter a la vez.
      </p>
    </div>

    <!-- Links -->
    <nav class="footer__nav" aria-label="Enlaces del pie de página">
      <div class="footer__nav-group">
        <p class="footer__nav-title">Producto</p>
        <ul>
          <li><a href="/learn" class="footer__link">Aprender</a></li>
          <li><a href="/library" class="footer__link">Biblioteca</a></li>
          <li><a href="/progress" class="footer__link">Progreso</a></li>
        </ul>
      </div>
      <div class="footer__nav-group">
        <p class="footer__nav-title">Recursos</p>
        <ul>
          <li><a href="/docs" class="footer__link">Documentación</a></li>
          <li><a href="/examples" class="footer__link">JSON de ejemplo</a></li>
          <li><a href="/faq" class="footer__link">FAQ</a></li>
        </ul>
      </div>
      <div class="footer__nav-group">
        <p class="footer__nav-title">Legal</p>
        <ul>
          <li><a href="/privacy" class="footer__link">Privacidad</a></li>
          <li><a href="/terms" class="footer__link">Términos</a></li>
        </ul>
      </div>
    </nav>

  </div>

  <div class="footer__bottom">
    <p class="footer__copy">&copy; 2025 LinguaFlow. MIT License.</p>
    <div class="footer__socials">
      <a href="#" class="footer__social-link" aria-label="GitHub">
        <svg class="icon" ...></svg>
      </a>
    </div>
  </div>
</footer>
```

```css
.footer {
  background: var(--ink-black);
  color: var(--rice-white);
  padding: 3rem 0 0;
  margin-top: auto;
}

.footer__inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2.5rem;
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 3rem;
}

.footer__logo {
  font-family: var(--font-cjk);
  font-size: 2.5rem;
  color: var(--vermilion);
  display: block;
  margin-bottom: 0.75rem;
}

.footer__tagline {
  font-size: 0.875rem;
  color: rgba(245,240,232,0.5);
  line-height: 1.6;
  max-width: 220px;
  font-style: italic;
  font-family: var(--font-display);
}

.footer__nav {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}

.footer__nav-title {
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: rgba(245,240,232,0.4);
  margin-bottom: 1rem;
}

.footer__nav ul { list-style: none; padding: 0; display: flex; flex-direction: column; gap: 0.5rem; }

.footer__link {
  font-size: 0.875rem;
  color: rgba(245,240,232,0.6);
  text-decoration: none;
  transition: color var(--dur-fast);
}

.footer__link:hover { color: var(--rice-white); }

.footer__bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.25rem 2.5rem;
  border-top: 1px solid rgba(245,240,232,0.1);
  margin-top: 2.5rem;
}

.footer__copy { font-size: 0.78rem; color: rgba(245,240,232,0.35); }

.footer__socials { display: flex; gap: 0.5rem; }

.footer__social-link {
  color: rgba(245,240,232,0.4);
  transition: color var(--dur-fast), transform var(--dur-fast);
  display: flex;
}

.footer__social-link:hover { color: var(--rice-white); transform: translateY(-2px); }

@media (max-width: 768px) {
  .footer__inner { grid-template-columns: 1fr; }
  .footer__nav { grid-template-columns: repeat(2, 1fr); }
}
```

---

## 🎬 Flujo de Interacción Principal

```
1. Usuario llega → Hero Section (sin JSON)
2. Clic en "Subir JSON" → Upload Drop Zone
3. Arrastra/selecciona frase_001.json
4. handleFile() parsea → renderPhrase(data)
5. Phrase Banner aparece con animación stagger
6. Token Grid muestra 5 Token Cards
7. Clic en token → Explanation Drawer abre (slide-in)
8. Tabs: Palabras / Flashcards / Quiz
9. Flashcard: clic voltea con CSS 3D flip
10. Quiz: opción seleccionada → feedback inmediato
11. Toast: "¡Perfecto! +5 puntos"
```

---

## ♿ Accesibilidad — Checklist

```
☑ Todos los controles interactivos tienen aria-label o texto visible
☑ Orden de foco lógico (tabindex controlado)
☑ Roles ARIA: dialog, tablist, tab, tabpanel, alert, status, list
☑ aria-live para actualizaciones dinámicas (toast, quiz feedback)
☑ Colores con contraste ≥ 4.5:1 (WCAG AA)
☑ Focus-visible visible con outline vermilion
☑ Reducción de movimiento:
   @media (prefers-reduced-motion: reduce) {
     * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
   }
☑ Formularios con label asociados
☑ Imágenes con alt descriptivo
☑ lang="" en elementos con idioma extranjero
☑ Headings en orden jerárquico (h1→h2→h3)
☑ Skip-to-main link al inicio del body
```

---

## 📁 Estructura de Archivos

```
linguaflow/
├── index.html
├── assets/
│   ├── css/
│   │   ├── reset.css          ← normalize / box-sizing
│   │   ├── tokens.css         ← variables CSS (colores, tipografía, motion)
│   │   ├── layout.css         ← navbar, sidebar, content-area, footer
│   │   ├── components.css     ← todos los componentes UI
│   │   └── utilities.css      ← visually-hidden, truncate, etc.
│   ├── js/
│   │   ├── app.js             ← punto de entrada, estado global
│   │   ├── upload.js          ← Upload Drop Zone, file parsing
│   │   ├── phrase.js          ← Phrase Banner, Token Grid
│   │   ├── flashcard.js       ← Flashcard Viewer
│   │   ├── quiz.js            ← Quiz Module
│   │   ├── theme.js           ← Theme Toggle, dark mode
│   │   ├── tabs.js            ← Tabs component
│   │   ├── drawer.js          ← Explanation Drawer
│   │   ├── toast.js           ← Toast Notifications
│   │   └── audio.js           ← Audio Player / TTS
│   └── fonts/                 ← fuentes locales (opcional)
├── examples/
│   └── frase_001.json         ← JSON de ejemplo incluido
└── README.md
```

---

*LinguaFlow Design System