/**
 * Taxonomía compartida entre el esquema de Content Collections
 * (src/content.config.ts) y la capa de utilidades (src/lib/tactica.ts).
 * Una única fuente de verdad evita que los enums diverjan.
 */

export const DISCIPLINES = ["boxeo", "mma", "kickboxing"] as const;
export type Discipline = (typeof DISCIPLINES)[number];

export const DIFFICULTIES = ["Fundamentos", "Intermedio", "Avanzado"] as const;
export type Difficulty = (typeof DIFFICULTIES)[number];

export const GLOSSARY_CATEGORIES = ["Golpeo", "Desplazamiento", "Defensa", "Clinch y Suelo"] as const;
export type GlossaryCategory = (typeof GLOSSARY_CATEGORIES)[number];

export const DIAGRAM_TYPES = [
  "pendulo",
  "corte-ring",
  "trampa-finta",
  "presion-jaula",
  "low-kick",
  "contragolpe",
] as const;
export type DiagramType = (typeof DIAGRAM_TYPES)[number];

export const METRIC_KEYS = ["distancia", "ritmo", "defensa", "ajuste"] as const;
export type MetricKey = (typeof METRIC_KEYS)[number];
