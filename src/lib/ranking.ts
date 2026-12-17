import type { Propuesta, PotencialImpacto, Vertical, VotoRegistro } from "./types";
import { VERTICAL_INTERNA, VERTICAL_PRODUCTO } from "./types";

export type Consenso =
  | "Sin votos"
  | "Pocos votos"
  | "Alto consenso"
  | "Consenso moderado"
  | "Dividido";

export interface PropuestaStats {
  propuesta: Propuesta;
  votos: VotoRegistro[];
  n: number;
  promedio: number | null;
  min: number | null;
  max: number | null;
  desviacion: number | null;
  altaPrioridad: number;
  consenso: Consenso;
  /** Posición entre todas las propuestas con votos (1 = mejor). */
  posicionGlobal: number | null;
  /** Posición dentro de su vertical (1 = mejor). */
  posicionVertical: number | null;
}

const PESO_POTENCIAL: Record<PotencialImpacto, number> = {
  "Muy alto": 4,
  Alto: 3,
  "Medio-Alto": 2,
  Medio: 1,
};

/** Puntaje a priori (sin votos): potencial declarado + preselección. Sirve sólo como respaldo. */
export function scorePrevio(p: Propuesta): number {
  return PESO_POTENCIAL[p.potencial] + (p.estadoInicial === "Preseleccionada" ? 1 : 0);
}

export function normalizarVotante(v: string): string {
  return v.trim().replace(/\s+/g, " ").toLowerCase();
}

function clasificarConsenso(n: number, desviacion: number | null): Consenso {
  if (n === 0) return "Sin votos";
  if (n === 1 || desviacion === null) return "Pocos votos";
  if (desviacion <= 0.6) return "Alto consenso";
  if (desviacion <= 1.1) return "Consenso moderado";
  return "Dividido";
}

function comparar(a: PropuestaStats, b: PropuestaStats): number {
  if ((a.n > 0) !== (b.n > 0)) return a.n > 0 ? -1 : 1;
  if (a.n > 0 && b.n > 0) {
    const pa = a.promedio ?? 0;
    const pb = b.promedio ?? 0;
    if (pb !== pa) return pb - pa;
    if (b.n !== a.n) return b.n - a.n;
  }
  const sp = scorePrevio(b.propuesta) - scorePrevio(a.propuesta);
  if (sp !== 0) return sp;
  return a.propuesta.id.localeCompare(b.propuesta.id);
}

/** Calcula estadísticas por propuesta. Devuelve la lista ordenada del mejor al peor. */
export function calcularStats(propuestas: Propuesta[], votos: VotoRegistro[]): PropuestaStats[] {
  const porPropuesta = new Map<string, VotoRegistro[]>();
  for (const v of votos) {
    const arr = porPropuesta.get(v.propuestaId);
    if (arr) arr.push(v);
    else porPropuesta.set(v.propuestaId, [v]);
  }

  const stats: PropuestaStats[] = propuestas.map((propuesta) => {
    const vs = porPropuesta.get(propuesta.id) ?? [];
    const n = vs.length;
    if (n === 0) {
      return {
        propuesta,
        votos: vs,
        n,
        promedio: null,
        min: null,
        max: null,
        desviacion: null,
        altaPrioridad: 0,
        consenso: "Sin votos",
        posicionGlobal: null,
        posicionVertical: null,
      };
    }
    const puntajes = vs.map((v) => v.puntaje);
    const suma = puntajes.reduce((acc, x) => acc + x, 0);
    const promedio = suma / n;
    const varianza = puntajes.reduce((acc, x) => acc + (x - promedio) ** 2, 0) / n;
    const desviacion = Math.sqrt(varianza);
    return {
      propuesta,
      votos: vs,
      n,
      promedio,
      min: Math.min(...puntajes),
      max: Math.max(...puntajes),
      desviacion,
      altaPrioridad: vs.filter((v) => v.prioridad === "Alta").length,
      consenso: clasificarConsenso(n, desviacion),
      posicionGlobal: null,
      posicionVertical: null,
    };
  });

  stats.sort(comparar);

  let g = 0;
  const porVertical = new Map<Vertical, number>();
  for (const s of stats) {
    if (s.n === 0) continue;
    g += 1;
    s.posicionGlobal = g;
    const pv = (porVertical.get(s.propuesta.vertical) ?? 0) + 1;
    porVertical.set(s.propuesta.vertical, pv);
    s.posicionVertical = pv;
  }
  return stats;
}

export function porVertical(stats: PropuestaStats[], vertical: Vertical): PropuestaStats[] {
  return stats.filter((s) => s.propuesta.vertical === vertical);
}

export function topVertical(stats: PropuestaStats[], vertical: Vertical): PropuestaStats | null {
  return porVertical(stats, vertical).find((s) => s.n > 0) ?? null;
}

export function resumenVotacion(votos: VotoRegistro[]) {
  const votantes = new Set(votos.map((v) => normalizarVotante(v.votante)));
  return { totalVotos: votos.length, totalVotantes: votantes.size };
}

export { VERTICAL_INTERNA, VERTICAL_PRODUCTO };
