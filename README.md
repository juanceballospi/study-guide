# 📚 Study Guide — Politécnico Internacional

Aplicación web de guías de estudio para los cursos del Politécnico Internacional. Permite a los estudiantes repasar el contenido teórico, practicar con ejercicios y evaluarse con tests interactivos.

## Cursos disponibles

| Código | Curso                | Docente         |
| ------ | -------------------- | --------------- |
| 0546   | Diseño de Algoritmos | Sergio Supelano |

## Funcionalidades

Cada curso incluye tres secciones accesibles por pestañas:

- **Guía de Estudio** — contenido teórico estructurado con ejemplos y bloques de código.
- **Ejercicios** — problemas prácticos con solución ocultable para practicar en PSeInt.
- **Tests** — cuestionarios de selección múltiple con retroalimentación inmediata, registro de mejor puntaje y posibilidad de reintentar.

## Stack tecnológico

- [Next.js 15](https://nextjs.org) — framework con App Router
- [Tailwind CSS](https://tailwindcss.com) — estilos utilitarios
- [shadcn/ui](https://ui.shadcn.com) — componentes de UI (Dialog, Tabs, Alert, Badge, Breadcrumb)
- [Lucide React](https://lucide.dev) — íconos
- `localStorage` — persistencia del mejor puntaje por test

## Estructura del proyecto

```
app/
  page.tsx                    → Página de inicio (listado de cursos)
  algorithm_design/
    page.tsx                  → Página del curso Diseño de Algoritmos

components/
  cource-header.tsx           → Encabezado del curso con badge y título
  title.tsx                   → Componente de título principal (h1)
  subtitle.tsx                → Componente de subtítulo de sección (h2)
  headline.tsx                → Componente de titular interno (h3)
  subheadline.tsx             → Componente de subtitular interno (h4)
  tag.tsx                     → Etiqueta de código inline con color por curso
  algorithm_design/
    guide-content.tsx         → Contenido de la Guía de Estudio
    exercise-content.tsx      → Listado de ejercicios
    exercise-card.tsx         → Tarjeta de ejercicio con solución ocultable
    test-content.tsx          → Listado de tests
    test-card.tsx             → Tarjeta de test con modal interactivo
```

## Desarrollo local

```bash
pnpm dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.
