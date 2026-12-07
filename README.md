# Ring Táctico

> **Cada golpe es una decisión.** Plataforma editorial de análisis táctico de deportes de combate —boxeo, MMA y kickboxing— diseñada para estudiar distancias, guardias, patrones y ajustes entre asaltos.

**Ring Táctico** es un sitio estático de alto rendimiento que combina artículos tácticos en Markdown, diagramas vectoriales cenitales generados en SVG, métricas cuantitativas y un glosario técnico bidireccionalmente conectado con cada combate.

---

## Stack tecnológico

- **[Astro v7.4.14](https://astro.build/)** — Arquitectura estática con transiciones fluidas mediante `<ClientRouter />` y renderizado nativo de colecciones (`import { render } from "astro:content"`).
- **[Tailwind CSS v4.3.5](https://tailwindcss.com/)** (`@tailwindcss/vite`) — Configuración CSS-first con `@theme`, utilidades personalizadas (`@utility`) y directiva `@source inline` para blindar clases en rutas dinámicas.
- **TypeScript** — Tipado estricto de extremo a extremo con taxonomía centralizada en `src/lib/taxonomia.ts`.
- **Content Collections + Zod** (`astro/zod` + `glob` loader) — Esquemas validados en compilación para las colecciones `analisis` y `glosario`, con verificación automática de integridad referencial.

---

## Arquitectura y rutas

El proyecto genera **17 rutas estáticas** (inicio, archivo, glosario, acerca, página 404, 3 vistas de disciplina y 9 estudios tácticos):

| Ruta | Archivo fuente | Descripción |
| :--- | :--- | :--- |
| `/` | `src/pages/index.astro` | Portada editorial con hero, estudio destacado del mes, selección de análisis, disciplinas y conceptos clave. |
| `/archivo` | `src/pages/archivo.astro` | Catálogo completo con buscador sin tildes, filtros por disciplina/dificultad, ordenamiento y sincronización de URL (`?q=`, `?disciplina=`). |
| `/analisis/[slug]` | `src/pages/analisis/[slug].astro` | Vista de detalle dinámico con barra de progreso de lectura, diagrama táctico completo, perfil de métricas, índice rápido, cuerpo editorial, sidebar sticky y análisis relacionados. |
| `/disciplina/[disciplina]` | `src/pages/disciplina/[disciplina].astro` | Vista dinámica para `boxeo`, `mma` y `kickboxing` con promedio real de métricas, pilares tácticos, estudios de la disciplina y vocabulario asociado. |
| `/glosario` | `src/pages/glosario.astro` | Glosario interactivo con búsqueda sin tildes, filtros por categoría y disciplina, tarjetas escaneables con acordeón nativo `<details>` y auto-apertura por ancla (`#<id>`). |
| `/acerca` | `src/pages/acerca.astro` | Manifiesto editorial, metodología de lectura, guía de las 4 métricas, galería compacta de los 6 arquetipos de diagrama y ficha técnica del stack. |
| `/404` | `src/pages/404.astro` | Página de error personalizada (*404 · Fuera de Distancia*) con accesos rápidos al inicio y al archivo. |

### Estructura de `src/`

```text
src/
├── components/        # Header, Footer, AnalisisCard, TacticalDiagram (SVG) y MetricsBars
├── content/
│   ├── analisis/      # 9 estudios tácticos en Markdown validados con Zod
│   └── glosario/      # 10 conceptos técnicos con resumen, cuerpo y contraataque
├── layouts/           # BaseLayout.astro (metadatos, fuentes, ClientRouter y scroll reveal)
├── lib/
│   ├── taxonomia.ts   # Fuente única de verdad (disciplinas, dificultades, categorías, diagramas, métricas)
│   └── tactica.ts     # Consultas tipadas, relacionados, estadísticas y assertGlossaryIntegrity()
├── pages/             # Rutas estáticas y dinámicas ([slug], [disciplina])
├── styles/            # global.css (tokens @theme, @utility bg-tactical-grid y .prose-tactica)
└── content.config.ts  # Definición de Content Collections con glob loader y Zod
```

---

## Funcionalidades destacadas

- **Interconexión bidireccional validada en build:** cada análisis referencia conceptos del glosario (`glossaryRefs`) y el glosario enlaza de vuelta a todos los estudios donde aparece cada concepto. La función `assertGlossaryIntegrity()` valida en compilación que no existan referencias rotas.
- **Buscador sin tildes y filtros combinables:** tanto `/archivo` como `/glosario` normalizan acentos (`NFD`), actualizan contadores accesibles (`aria-live="polite"`) y muestran estados vacíos con restablecimiento en un clic.
- **Diagramas tácticos SVG propios (`RT-01` a `RT-06`):** seis arquetipos geométricos paramétricos (`pendulo`, `corte-ring`, `trampa-finta`, `presion-jaula`, `low-kick`, `contragolpe`) sin imágenes externas ni recursos rotos.
- **Experiencia de lectura editorial:** barra de progreso de lectura fija bajo el header, índice rápido **"En este análisis"** generado desde los encabezados del Markdown y tarjetas del glosario con acordeón nativo `<details>`.
- **Navegación con `ClientRouter` y accesibilidad:** todos los scripts cliente se inicializan en `astro:page-load` con `AbortController` y limpieza en `astro:before-swap`. Todas las animaciones respetan `prefers-reduced-motion: reduce`.

---

## Sistema de diseño

### Paleta de tokens (`@theme`)

| Token | Hex | Uso |
| :--- | :--- | :--- |
| `--color-canvas` | `#09090b` | Fondo principal oscuro |
| `--color-surface` | `#111114` | Tarjetas y contenedores editoriales |
| `--color-surface-elevated` | `#18181c` | Estados hover y superficies elevadas |
| `--color-border-subtle` | `#27272a` | Bordes, divisores y grilla táctica |
| `--color-crimson` | `#dc2626` | Acento principal de combate y acciones primarias |
| `--color-gold` | `#f59e0b` | Métrica destacada, lecciones clave y categorías |
| `--color-ink` / `--color-ink-muted` | `#fafafa` / `#a1a1aa` | Jerarquía tipográfica de alto contraste |

### Tipografías

- **Display:** `Barlow Condensed` (titulares, cifras y navegación móvil)
- **Cuerpo:** `Plus Jakarta Sans` (lectura editorial e interfaz)
- **Monoespaciada:** `JetBrains Mono` (etiquetas técnicas, códigos `RT-01`–`RT-06`, métricas y metadatos)

---

## Cómo ejecutar localmente

Requiere **Node.js ≥ 22.23.4**.

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm run dev

# 3. Compilar sitio estático para producción
npm run build

# 4. Previsualizar el build de producción
npm run preview
```
