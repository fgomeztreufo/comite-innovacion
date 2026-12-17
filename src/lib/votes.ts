import { PROPUESTAS } from "@/data/propuestas";
import type { Prioridad, VotoRegistro } from "./types";
import { normalizarVotante } from "./ranking";

export const MAX_COMENTARIO = 280;
export const MAX_VOTANTE = 60;

const IDS_VALIDOS = new Set(PROPUESTAS.map((p) => p.id));
const PRIORIDADES: Prioridad[] = ["Alta", "Media", "Baja"];

export function claveVoto(votante: string, propuestaId: string): string {
  return `${normalizarVotante(votante)}::${propuestaId}`;
}

export function limpiarVotante(v: string): string {
  return v.trim().replace(/\s+/g, " ").slice(0, MAX_VOTANTE);
}

/** Valida un objeto desconocido (localStorage, importación) y devuelve un voto limpio o null. */
export function validarVoto(raw: unknown): VotoRegistro | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  const propuestaId = typeof r.propuestaId === "string" ? r.propuestaId : "";
  const votante = typeof r.votante === "string" ? limpiarVotante(r.votante) : "";
  const puntaje = typeof r.puntaje === "number" ? r.puntaje : Number.NaN;
  if (!IDS_VALIDOS.has(propuestaId) || !votante) return null;
  if (!Number.isInteger(puntaje) || puntaje < 1 || puntaje > 5) return null;
  const prioridad = PRIORIDADES.includes(r.prioridad as Prioridad)
    ? (r.prioridad as Prioridad)
    : "Media";
  const comentario =
    typeof r.comentario === "string" ? r.comentario.slice(0, MAX_COMENTARIO) : "";
  const ts =
    typeof r.timestamp === "string" && !Number.isNaN(Date.parse(r.timestamp))
      ? r.timestamp
      : new Date(0).toISOString();
  const id = typeof r.id === "string" && r.id ? r.id.slice(0, 80) : claveVoto(votante, propuestaId);
  return { id, propuestaId, votante, puntaje, prioridad, comentario, timestamp: ts };
}

/** Une dos listas de votos. Un voto por votante y propuesta; gana el más reciente. */
export function fusionarVotos(base: VotoRegistro[], nuevos: VotoRegistro[]): VotoRegistro[] {
  const mapa = new Map<string, VotoRegistro>();
  for (const v of [...base, ...nuevos]) {
    const k = claveVoto(v.votante, v.propuestaId);
    const actual = mapa.get(k);
    if (!actual || Date.parse(v.timestamp) >= Date.parse(actual.timestamp)) mapa.set(k, v);
  }
  return Array.from(mapa.values());
}

/** Extrae votos de un JSON exportado por este portal (objeto con `votos` o arreglo directo). */
export function parsearImportacion(texto: string): {
  votos: VotoRegistro[];
  descartados: number;
} {
  const data: unknown = JSON.parse(texto);
  const lista: unknown[] = Array.isArray(data)
    ? data
    : data && typeof data === "object" && Array.isArray((data as { votos?: unknown }).votos)
      ? (data as { votos: unknown[] }).votos
      : [];
  const votos: VotoRegistro[] = [];
  let descartados = 0;
  for (const item of lista) {
    const v = validarVoto(item);
    if (v) votos.push(v);
    else descartados += 1;
  }
  return { votos, descartados };
}
