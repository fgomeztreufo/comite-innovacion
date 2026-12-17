import type { PropuestaStats } from "./ranking";
import { VERTICAL_PRODUCTO } from "./types";
import type { VotoRegistro } from "./types";
import { etiquetaPuntaje } from "./types";

export type Celda = string | number | null | undefined;

export interface OpcionesExport {
  /** Usa coma decimal (recomendado para Google Sheets en español). */
  comaDecimal: boolean;
}

/**
 * Texto libre -> una sola línea sin tabuladores ni saltos. Neutraliza celdas que
 * Sheets/Excel interpretarían como fórmula (empiezan con = + - @).
 */
export function limpiarTexto(valor: string): string {
  const plano = valor
    .replace(/[\r\n\t\u2028\u2029]+/g, " ")
    .replace(/\s{2,}/g, " ")
    .trim();
  return /^[=+\-@]/.test(plano) ? `'${plano}` : plano;
}

function celdaATexto(c: Celda, o: OpcionesExport): string {
  if (c === null || c === undefined) return "";
  if (typeof c === "number") {
    if (!Number.isFinite(c)) return "";
    const s = Number.isInteger(c) ? String(c) : c.toFixed(2);
    return o.comaDecimal ? s.replace(".", ",") : s;
  }
  return limpiarTexto(c);
}

/** TSV: una fila por línea, columnas separadas por tabulación. Pegar en A1 de Google Sheets. */
export function aTSV(filas: Celda[][], o: OpcionesExport): string {
  return filas.map((fila) => fila.map((c) => celdaATexto(c, o)).join("\t")).join("\n");
}

/** CSV RFC 4180 con BOM opcional para que Excel respete UTF-8. */
export function aCSV(filas: Celda[][], o: OpcionesExport): string {
  const esc = (s: string) => (/[",\n\r;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s);
  return filas.map((fila) => fila.map((c) => esc(celdaATexto(c, o))).join(",")).join("\r\n");
}

const ENCABEZADO_RANKING = [
  "Pos. vertical",
  "Pos. global",
  "ID",
  "Vertical",
  "Tema",
  "Propuesta",
  "Autor",
  "Potencial",
  "Estado inicial",
  "Enfoque",
  "N° votos",
  "Promedio",
  "Mín",
  "Máx",
  "Votos prioridad alta",
  "Consenso",
  "Comentarios",
];

/** Filas de la Matriz de Selección: todas las propuestas, Producto primero, ordenadas por ranking. */
export function filasRanking(stats: PropuestaStats[]): Celda[][] {
  const orden = [...stats].sort((a, b) => {
    const va = a.propuesta.vertical === VERTICAL_PRODUCTO ? 0 : 1;
    const vb = b.propuesta.vertical === VERTICAL_PRODUCTO ? 0 : 1;
    return va - vb; // sort estable: conserva el orden de ranking dentro de cada vertical
  });
  const filas: Celda[][] = [ENCABEZADO_RANKING];
  for (const s of orden) {
    const p = s.propuesta;
    const comentarios = s.votos
      .filter((v) => v.comentario.trim())
      .map((v) => `${v.votante}: ${v.comentario}`)
      .join(" | ");
    filas.push([
      s.posicionVertical,
      s.posicionGlobal,
      p.id,
      p.vertical,
      p.tema,
      p.titulo,
      p.autor,
      p.potencial,
      p.estadoInicial,
      p.enfoque,
      s.n,
      s.promedio,
      s.min,
      s.max,
      s.altaPrioridad,
      s.consenso,
      comentarios,
    ]);
  }
  return filas;
}

const ENCABEZADO_VOTOS = [
  "ID voto",
  "ID propuesta",
  "Propuesta",
  "Votante",
  "Puntaje",
  "Valoración",
  "Prioridad",
  "Comentario",
  "Fecha (ISO)",
];

export function filasVotos(
  votos: VotoRegistro[],
  titulos: Map<string, string>,
): Celda[][] {
  const orden = [...votos].sort(
    (a, b) => a.propuestaId.localeCompare(b.propuestaId) || a.votante.localeCompare(b.votante),
  );
  return [
    ENCABEZADO_VOTOS,
    ...orden.map((v) => [
      v.id,
      v.propuestaId,
      titulos.get(v.propuestaId) ?? "",
      v.votante,
      v.puntaje,
      etiquetaPuntaje(v.puntaje),
      v.prioridad,
      v.comentario,
      v.timestamp,
    ]),
  ];
}

export function jsonExport(votos: VotoRegistro[], stats: PropuestaStats[]): string {
  return JSON.stringify(
    {
      exportadoEn: new Date().toISOString(),
      escala: "1=No avanza, 2=Interesante, 3=Relevante, 4=Alta prioridad, 5=Top",
      votos,
      ranking: stats.map((s) => ({
        posicionGlobal: s.posicionGlobal,
        posicionVertical: s.posicionVertical,
        id: s.propuesta.id,
        vertical: s.propuesta.vertical,
        titulo: s.propuesta.titulo,
        autor: s.propuesta.autor,
        votos: s.n,
        promedio: s.promedio === null ? null : Number(s.promedio.toFixed(2)),
        consenso: s.consenso,
      })),
    },
    null,
    2,
  );
}
