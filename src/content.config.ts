import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { DIAGRAM_TYPES, DIFFICULTIES, DISCIPLINES, GLOSSARY_CATEGORIES } from "./lib/taxonomia";

const disciplineSchema = z.enum(DISCIPLINES);
const difficultySchema = z.enum(DIFFICULTIES);
const score = z.number().int().min(0).max(100);
const text = z.string().trim().min(1);

const analisis = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/analisis" }),
  schema: z.object({
    title: text,
    subtitle: text,
    discipline: disciplineSchema,
    fighters: z.tuple([text, text]),
    division: text,
    event: text,
    publishedAt: z.coerce.date(),
    readingTime: z.number().int().positive(),
    featured: z.boolean(),
    difficulty: difficultySchema,
    tacticalStyle: text,
    tags: z.array(text).min(3).max(4),
    // IDs exactos de la colección `glosario` (validados en build por src/lib/tactica.ts)
    glossaryRefs: z.array(text).min(1),
    metrics: z.object({
      distancia: score,
      ritmo: score,
      defensa: score,
      ajuste: score,
    }),
    diagramType: z.enum(DIAGRAM_TYPES),
    keyTakeaway: text,
  }),
});

const glosario = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/glosario" }),
  schema: z.object({
    term: text,
    category: z.enum(GLOSSARY_CATEGORIES),
    disciplines: z.array(disciplineSchema).min(1),
    difficulty: difficultySchema,
    summary: text,
    counter: text,
  }),
});

export const collections = { analisis, glosario };
