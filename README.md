# Aprendizaje de idiomas — Apps

Dos aplicaciones web SPA para aprender idiomas, construidas con React + TypeScript.

---

## [Hanzi AI](./hanzai-app) — 汉字 AI

**Aprende chino con inteligencia artificial.**

El usuario escribe un tema (ej. "comida", "familia", "colores") y la app llama a la API de **OpenRouter** para que un LLM genere contenido educativo personalizado:

- **Bases:** texto explicativo en español con hanzi, pinyin y gramática.
- **Oraciones:** 3 frases de ejemplo con desglose carácter por carácter, traducción y variantes intercambiables.

Las palabras resaltadas en cada frase se pueden **intercambiar** con alternativas (ej. cambiar "yo" por "él") y todo se actualiza al instante. Las lecciones se guardan en **localStorage** para verlas sin conexión.

Incluye historial de búsqueda, selector de modelo LLM y tema oscuro/claro.

**Tecnologías:** React 19, TypeScript, Vite, Tailwind CSS v4, Zustand, Zod, Framer Motion, Radix UI, Lucide.

---

## [LinguaFlow](./LinguaFlow)

**Estudio profundo de frases mediante descomposición atómica.**

El usuario **sube un archivo JSON** con una frase desglosada en tokens (caracteres individuales con lecturas, variantes, significado y etimología) y la app genera una experiencia de estudio completa:

- **Banner de frase:** la frase completa con cada token clickeable. Palabras multicarácter agrupadas visualmente.
- **Cuadrícula de caracteres:** cada token como tarjeta con selector de variante (simplificado/tradicional o UK/US), lectura fonética (pinyin/IPA) y significado.
- **Drawer de etimología:** panel lateral con la etimología completa del carácter seleccionado.
- **Flashcards:** modo de estudio con tarjetas intercambiables y sistema de puntuación (Difícil/Regular/Fácil).
- **Quiz:** generación automática de preguntas tipo test con opciones mezcladas y puntuación final.

Soporta múltiples idiomas (chino, inglés, etc.) con gestión de lecciones por idioma. Todo se persiste en **localStorage**.

**Tecnologías:** React 18, TypeScript, Vite, React Router v6, CSS puro con tokens de diseño, Web Speech API.

---

**Ambas apps son 100% cliente-side, sin backend ni autenticación.**
