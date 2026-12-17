/** Minúsculas y sin tildes, para búsquedas tolerantes. */
export function normalizar(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export interface AutorInfo {
  nombre: string;
  /** Texto entre paréntesis, p. ej. "quiere liderarla". */
  nota: string | null;
  rol: "lidera" | "participa" | "prueba" | "piloto" | "tardia" | null;
  rolEtiqueta: string | null;
}

/** Separa "Nombre (nota)" y clasifica quién quiere liderar, participar, probar o sumarse. */
export function parseAutor(autor: string): AutorInfo {
  const m = autor.match(/^(.*?)\s*\((.*)\)\s*$/);
  const nombre = (m ? m[1] : autor).trim();
  const nota = m ? m[2].trim() : null;
  const n = nota ? normalizar(nota) : "";
  let rol: AutorInfo["rol"] = null;
  let rolEtiqueta: string | null = null;
  if (n.includes("liderar")) {
    rol = "lidera";
    rolEtiqueta = "Quiere liderarla";
  } else if (n.includes("participar")) {
    rol = "participa";
    rolEtiqueta = "Quiere participar";
  } else if (n.includes("probar")) {
    rol = "prueba";
    rolEtiqueta = "Quiere probarlo";
  } else if (n.includes("piloto")) {
    rol = "piloto";
    rolEtiqueta = "Se suma a un piloto";
  } else if (n.includes("fuera de tiempo")) {
    rol = "tardia";
    rolEtiqueta = "Entrada tardía";
  }
  return { nombre, nota, rol, rolEtiqueta };
}

export function formatoNumero(n: number | null, decimales = 2, coma = false): string {
  if (n === null || Number.isNaN(n)) return "";
  const s = n.toFixed(decimales);
  return coma ? s.replace(".", ",") : s;
}

export function pluralizar(n: number, singular: string, plural: string): string {
  return `${n} ${n === 1 ? singular : plural}`;
}
