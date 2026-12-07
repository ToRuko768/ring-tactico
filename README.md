<div align="center">
  <img src="public/favicon.svg" width="64" alt="Emblema Ring Táctico" />
  <h1>Ring Táctico</h1>
  <p>
    <strong>Cada golpe es una decisión.</strong><br />
    Plataforma editorial de análisis táctico de deportes de combate —boxeo, MMA y kickboxing— diseñada para estudiar distancias, guardias, patrones y ajustes entre asaltos.
  </p>
</div>

---

**Ring Táctico** es un sitio estático de alto rendimiento que combina artículos tácticos en Markdown, pizarras vectoriales interactivas generadas en SVG, radares cuantitativos individuales y comparativos, buscador global por teclado y un glosario técnico bidireccionalmente conectado con cada combate.

---

## Stack tecnológico

- **[Astro v7.4.14](https://astro.build/)** — Arquitectura estática de 18 rutas con transiciones fluidas mediante `<ClientRouter />` y renderizado nativo de colecciones (`import { render } from "astro:content"`).
- **[Tailwind CSS v4.3.5](https://tailwindcss.com/)** (`@tailwindcss/vite`) — Configuración CSS-first con `@theme`, utilidades personalizadas (`@utility`) y directiva `@source inline` para blindar clases en rutas dinámicas.
- **TypeScript** — Tipado estricto de extremo a extremo con taxonomía centralizada en `src/lib/taxonomia.ts`.
- **Content Collections + Zod** (`astro/zod` + `glob` loader) — Esquemas validados en compilación para las colecciones `analisis` y `glosario`, con verificación automática de integridad referencial.

---

## Arquitectura y rutas

El proyecto genera **18 rutas estáticas** (inicio, archivo, comparador, glosario, acerca, página 404, 3 vistas de disciplina y 9 estudios tácticos):

| Ruta | Archivo fuente | Descripción |
| :--- | :--- | :--- |
| `/` | `src/pages/index.astro` | Portada editorial con hero atmosférico, contadores animados, estudio destacado del mes, selección de análisis, disciplinas y conceptos clave. |
| `/archivo` | `src/pages/archivo.astro` | Catálogo completo con buscador sin tildes, filtros por disciplina/dificultad, ordenamiento y sincronización de URL (`?q=`, `?disciplina=`). |
| `/comparar` | `src/pages/comparar.astro` | Comparador Táctico interactivo con selectores A vs. B, botón de intercambio, duelos rápidos, radar SVG doble, barras enfrentadas de diferenciales, síntesis automática y conceptos en común/diferenciales (`?a=`, `?b=`). |
| `/analisis/[slug]` | `src/pages/analisis/[slug].astro` | Vista de detalle dinámico con barra de progreso de lectura, pizarra táctica interactiva de 3 fases, radar de métricas, scroll-spy **"En este análisis"**, acceso directo al comparador, cuerpo editorial, sidebar sticky y análisis relacionados. |
| `/disciplina/[disciplina]` | `src/pages/disciplina/[disciplina].astro` | Vista dinámica para `boxeo`, `mma` y `kickboxing` con promedio real de métricas, pilares tácticos, estudios de la disciplina y vocabulario asociado. |
| `/glosario` | `src/pages/glosario.astro` | Glosario interactivo con búsqueda sin tildes, filtros por categoría y disciplina, tarjetas escaneables con acordeón nativo `<details>` y auto-apertura por ancla (`#<id>`). |
| `/acerca` | `src/pages/acerca.astro` | Manifiesto editorial, metodología de lectura, guía de las 4 métricas, galería compacta de los 6 arquetipos de diagrama y ficha técnica del stack. |
| `/404` | `src/pages/404.astro` | Página de error personalizada (*404 · Fuera de Distancia*) con accesos rápidos al inicio y al archivo. |

### Estructura de `src/`

```text
src/
├── components/        # Header, Footer, CommandPalette, RandomFightButton, AnalisisCard, TacticalDiagram (SVG) y MetricsBars
├── content/
│   ├── analisis/      # 9 estudios tácticos en Markdown validados con Zod
│   └── glosario/      # 10 conceptos técnicos con resumen, cuerpo y contraataque
├── layouts/           # BaseLayout.astro (metadatos, fuentes, ClientRouter, scroll reveal, spotlight, CommandPalette y botón Subir)
├── lib/
│   ├── taxonomia.ts   # Fuente única de verdad (disciplinas, dificultades, categorías, diagramas, métricas)
│   └── tactica.ts     # Consultas tipadas, relacionados, estadísticas y assertGlossaryIntegrity()
├── pages/             # 18 rutas estáticas y dinámicas (/comparar, [slug], [disciplina])
├── styles/            # global.css (tokens @theme, @source inline, @utility bg-tactical-grid y .prose-tactica)
└── content.config.ts  # Definición de Content Collections con glob loader y Zod
```

---

## Funcionalidades destacadas

- **Pizarra Táctica Interactiva de 3 fases (`RT-01` a `RT-06`):** seis arquetipos vectoriales cenitales (`pendulo`, `corte-ring`, `trampa-finta`, `presion-jaula`, `low-kick`, `contragolpe`) con exploración por fases y reproducción automática respetando `prefers-reduced-motion`.
- **Radar Táctico individual y Comparador con radar doble (`/comparar`):** visualización SVG de 4 ejes (`Distancia`, `Ritmo`, `Defensa`, `Ajuste`) en cada análisis y superposición interactiva de dos perfiles (`crimson` vs. `ice`) con tabla de diferenciales, síntesis automática del choque de estilos, conceptos compartidos y sincronización por URL (`?a=&b=`).
- **Buscador Global instantáneo (`Ctrl + K` / `Cmd + K` / `/`):** Command Palette accesible (`role="dialog"`, `aria-modal="true"`) con búsqueda sin tildes (`NFD`) sobre los 9 análisis, 10 conceptos del glosario, 3 disciplinas y 2 acciones rápidas, con navegación completa por teclado (`↑`, `↓`, `Enter`, `Esc`).
- **Botón `Combate aleatorio` sin repeticiones:** recorre los 9 análisis del archivo guardando los visitados en `sessionStorage` para no repetir en la sesión y reiniciar el ciclo automáticamente.
- **Paleta de 3 acentos por disciplina:** identidad cromática consistente con `crimson` para **Boxeo**, `gold` para **MMA** e `ice` para **Kickboxing**, reflejada en badges, tarjetas, spotlights y diagramas.
- **Interconexión bidireccional validada en build:** cada análisis referencia conceptos del glosario (`glossaryRefs`) y el glosario enlaza de vuelta a todos los estudios donde aparece cada concepto. `assertGlossaryIntegrity()` garantiza en compilación que no existan referencias rotas.
- **Experiencia editorial pulida y `<ClientRouter />`:** barra de progreso de lectura, mini *scroll-spy* en **"En este análisis"**, botón flotante **"↑ Subir"**, barras de métricas y contadores animados en viewport, con inicialización en `astro:page-load` + `AbortController` y limpieza estricta en `astro:before-swap`.

---

## Sistema de diseño

### Paleta de tokens (`@theme`)

| Token | Hex | Uso |
| :--- | :--- | :--- |
| `--color-canvas` | `#09090b` | Fondo principal oscuro |
| `--color-surface` | `#111114` | Tarjetas y contenedores editoriales |
| `--color-surface-elevated` | `#18181c` | Estados hover y superficies elevadas |
| `--color-border-subtle` | `#27272a` | Bordes, divisores y grilla táctica |
| `--color-crimson` | `#dc2626` | Acento de **Boxeo**, acciones primarias y Perfil A en Comparador |
| `--color-gold` | `#f59e0b` | Acento de **MMA**, métrica destacada, lecciones clave y categorías |
| `--color-ice` | `#38bdf8` | Acento de **Kickboxing** y Perfil B en Comparador |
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
