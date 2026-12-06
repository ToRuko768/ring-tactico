import { getCollection, type CollectionEntry } from "astro:content";
import { DISCIPLINES, type Discipline } from "./taxonomia";

export type AnalisisEntry = CollectionEntry<"analisis">;
export type GlosarioEntry = CollectionEntry<"glosario">;

/* --------------------------------------------------------------------------
   Metadatos de disciplinas
   Las clases de acento se escriben completas para que Tailwind v4 las detecte.
   -------------------------------------------------------------------------- */
export type AccentKey = "crimson" | "gold" | "ink";

export interface DisciplineMeta {
  slug: Discipline;
  name: string;
  shortName: string;
  description: string;
  tacticalFocus: string[];
  accentKey: AccentKey;
  accent: {
    text: string;
    border: string;
    bg: string;
    hoverBorder: string;
    groupHoverText: string;
  };
}

export const DISCIPLINES_MAP: Readonly<Record<Discipline, DisciplineMeta>> = {
  boxeo: {
    slug: "boxeo",
    name: "Boxeo",
    shortName: "BOX",
    description:
      "El ajedrez de los puños: distancia, ángulos y timing reducidos a dos herramientas y un cuadrilátero de seis metros.",
    tacticalFocus: ["Control de distancia", "Trabajo de jab", "Corte de ring", "Contragolpe"],
    accentKey: "crimson",
    accent: {
      text: "text-crimson",
      border: "border-crimson/40",
      bg: "bg-crimson/10",
      hoverBorder: "hover:border-crimson/60",
      groupHoverText: "group-hover:text-crimson",
    },
  },
  mma: {
    slug: "mma",
    name: "Artes Marciales Mixtas",
    shortName: "MMA",
    description:
      "El sistema más abierto del combate: la amenaza del derribo redefine cada intercambio de golpes y la jaula se convierte en un arma.",
    tacticalFocus: ["Presión de jaula", "Amenaza de derribo", "Patadas bajas", "Transiciones"],
    accentKey: "gold",
    accent: {
      text: "text-gold",
      border: "border-gold/40",
      bg: "bg-gold/10",
      hoverBorder: "hover:border-gold/60",
      groupHoverText: "group-hover:text-gold",
    },
  },
  kickboxing: {
    slug: "kickboxing",
    name: "Kickboxing",
    shortName: "KICK",
    description:
      "Cuatro extremidades y la distancia más larga del striking: combinaciones de golpe y patada, ritmo y gestión del castigo acumulado.",
    tacticalFocus: ["Gestión de distancia", "Low kick", "Fintas de nivel", "Volumen"],
    accentKey: "ink",
    accent: {
      text: "text-ink",
      border: "border-ink/40",
      bg: "bg-ink/10",
      hoverBorder: "hover:border-ink/60",
      groupHoverText: "group-hover:text-ink",
    },
  },
};

/** Type guard para validar parámetros de ruta como `/disciplina/[disciplina]`. */
export function isDiscipline(value: unknown): value is Discipline {
  return typeof value === "string" && (DISCIPLINES as readonly string[]).includes(value);
}

export function getDisciplineMeta(value: unknown): DisciplineMeta | undefined {
  return isDiscipline(value) ? DISCIPLINES_MAP[value] : undefined;
}

/* --------------------------------------------------------------------------
   Formato
   -------------------------------------------------------------------------- */
const dateFormatter = new Intl.DateTimeFormat("es", { day: "numeric", month: "short", year: "numeric" });

export function formatDate(date: Date): string {
  return Number.isNaN(date.getTime()) ? "" : dateFormatter.format(date);
}

export const padNumber = (n: number): string => String(Math.max(0, Math.trunc(n))).padStart(2, "0");

/* --------------------------------------------------------------------------
   Utilidades internas
   -------------------------------------------------------------------------- */
const byDateDesc = (a: AnalisisEntry, b: AnalisisEntry): number =>
  b.data.publishedAt.getTime() - a.data.publishedAt.getTime();

const byTermAsc = (a: GlosarioEntry, b: GlosarioEntry): number =>
  a.data.term.localeCompare(b.data.term, "es", { sensitivity: "base" });

const intersectionSize = (a: readonly string[], b: readonly string[]): number => {
  if (a.length === 0 || b.length === 0) return 0;
  const set = new Set(b.map((v) => v.toLowerCase()));
  return a.reduce((n, v) => (set.has(v.toLowerCase()) ? n + 1 : n), 0);
};

/* --------------------------------------------------------------------------
   Análisis
   -------------------------------------------------------------------------- */
export async function getAllAnalisis(): Promise<AnalisisEntry[]> {
  const entries = await getCollection("analisis");
  return [...entries].sort(byDateDesc);
}

export async function getFeaturedAnalisis(): Promise<AnalisisEntry[]> {
  const entries = await getAllAnalisis();
  return entries.filter((entry) => entry.data.featured);
}

/** Conteo real de análisis por disciplina (incluye disciplinas con 0). */
export async function getDisciplineCounts(): Promise<Record<Discipline, number>> {
  const counts = Object.fromEntries(DISCIPLINES.map((d) => [d, 0])) as Record<Discipline, number>;
  const entries = await getCollection("analisis");
  for (const entry of entries) counts[entry.data.discipline] += 1;
  return counts;
}

export async function getAnalisisByDiscipline(discipline: string): Promise<AnalisisEntry[]> {
  if (!isDiscipline(discipline)) return [];
  const entries = await getAllAnalisis();
  return entries.filter((entry) => entry.data.discipline === discipline);
}

/**
 * Análisis relacionados por puntuación:
 *  +3 misma disciplina · +2 por tag compartido · +1 por término de glosario compartido.
 * Empates: más reciente primero. Excluye la entrada actual.
 */
export async function getRelatedAnalisis(currentEntry: AnalisisEntry, limit = 3): Promise<AnalisisEntry[]> {
  const safeLimit = Number.isFinite(limit) ? Math.max(0, Math.floor(limit)) : 3;
  if (safeLimit === 0) return [];

  const entries = await getAllAnalisis();
  const { discipline, tags, glossaryRefs } = currentEntry.data;

  return entries
    .filter((entry) => entry.id !== currentEntry.id)
    .map((entry) => ({
      entry,
      score:
        (entry.data.discipline === discipline ? 3 : 0) +
        intersectionSize(tags, entry.data.tags) * 2 +
        intersectionSize(glossaryRefs, entry.data.glossaryRefs),
    }))
    .sort((a, b) => b.score - a.score || byDateDesc(a.entry, b.entry))
    .slice(0, safeLimit)
    .map(({ entry }) => entry);
}

/* --------------------------------------------------------------------------
   Glosario
   -------------------------------------------------------------------------- */
export async function getAllGlosario(): Promise<GlosarioEntry[]> {
  const entries = await getCollection("glosario");
  return [...entries].sort(byTermAsc);
}

export async function getGlosarioTerm(termId: string): Promise<GlosarioEntry | undefined> {
  if (!termId) return undefined;
  const entries = await getCollection("glosario");
  return entries.find((entry) => entry.id === termId);
}

/** Resuelve los `glossaryRefs` de un análisis a entradas reales (ignora IDs inexistentes). */
export async function getGlossaryTermsForAnalisis(entry: AnalisisEntry): Promise<GlosarioEntry[]> {
  const refs = entry.data.glossaryRefs;
  if (refs.length === 0) return [];
  const terms = await getCollection("glosario");
  const byId = new Map(terms.map((t) => [t.id, t]));
  return refs.map((id) => byId.get(id)).filter((t): t is GlosarioEntry => t !== undefined);
}

export interface GlossaryUsage {
  entry: GlosarioEntry;
  count: number;
}

/** Términos del glosario ordenados por número de análisis que los citan (desc). */
export async function getGlossaryUsage(): Promise<GlossaryUsage[]> {
  const [terms, analisis] = await Promise.all([getAllGlosario(), getCollection("analisis")]);
  const counts = new Map<string, number>();
  for (const entry of analisis) {
    for (const ref of entry.data.glossaryRefs) counts.set(ref, (counts.get(ref) ?? 0) + 1);
  }
  return terms
    .map((entry) => ({ entry, count: counts.get(entry.id) ?? 0 }))
    .sort((a, b) => b.count - a.count || byTermAsc(a.entry, b.entry));
}

export async function getAnalisisByGlossaryTerm(termId: string): Promise<AnalisisEntry[]> {
  if (!termId) return [];
  const entries = await getAllAnalisis();
  return entries.filter((entry) => entry.data.glossaryRefs.includes(termId));
}

/* --------------------------------------------------------------------------
   Integridad referencial y estadísticas
   -------------------------------------------------------------------------- */
export interface BrokenRef {
  analisisId: string;
  missingTermId: string;
}

export async function findBrokenGlossaryRefs(): Promise<BrokenRef[]> {
  const [analisis, glosario] = await Promise.all([getCollection("analisis"), getCollection("glosario")]);
  const validIds = new Set(glosario.map((t) => t.id));
  return analisis.flatMap((entry) =>
    entry.data.glossaryRefs
      .filter((ref) => !validIds.has(ref))
      .map((missingTermId) => ({ analisisId: entry.id, missingTermId })),
  );
}

/** Lanza un error en build si algún `glossaryRefs` apunta a un término inexistente. */
export async function assertGlossaryIntegrity(): Promise<void> {
  const broken = await findBrokenGlossaryRefs();
  if (broken.length > 0) {
    const detail = broken.map((b) => `  · ${b.analisisId} → "${b.missingTermId}"`).join("\n");
    throw new Error(`[Ring Táctico] glossaryRefs sin término correspondiente en /glosario:\n${detail}`);
  }
}

export interface TacticalStats {
  totalAnalisis: number;
  totalDisciplinas: number;
  totalConceptos: number;
}

export async function getTacticalStats(): Promise<TacticalStats> {
  await assertGlossaryIntegrity();
  const [analisis, glosario] = await Promise.all([getCollection("analisis"), getCollection("glosario")]);
  return {
    totalAnalisis: analisis.length,
    totalDisciplinas: new Set(analisis.map((entry) => entry.data.discipline)).size,
    totalConceptos: glosario.length,
  };
}
