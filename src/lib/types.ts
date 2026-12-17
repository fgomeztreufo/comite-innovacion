export type Vertical =
  | "Producto / Monetización"
  | "Aceleración Interna (Herramientas)";

export type EstadoSeleccion = "Preseleccionada" | "Sin seleccionar";

export type PotencialImpacto = "Muy alto" | "Alto" | "Medio-Alto" | "Medio";

export interface Propuesta {
  id: string; // "01" a "37"
  vertical: Vertical;
  tema: string;
  titulo: string;
  descripcion: string;
  autor: string;
  potencial: PotencialImpacto;
  enfoque: string;
  estadoInicial: EstadoSeleccion;
  notas?: string;
}

export type Prioridad = "Alta" | "Media" | "Baja";

/**
 * Escala de puntaje usada en este portal: 1 a 5.
 * 1 = No avanza, 2 = Interesante, 3 = Relevante, 4 = Alta prioridad, 5 = Top / Impulsor.
 */
export interface VotoRegistro {
  id: string;
  propuestaId: string;
  votante: string;
  puntaje: number;
  prioridad: Prioridad;
  comentario: string;
  timestamp: string;
}

/** Tamaño mínimo del comité: con menos votantes el ranking es preliminar. */
export const MIN_COMITE = 6;

export const VERTICAL_PRODUCTO: Vertical = "Producto / Monetización";
export const VERTICAL_INTERNA: Vertical = "Aceleración Interna (Herramientas)";

export const ESCALA_PUNTAJE: ReadonlyArray<{
  valor: number;
  etiqueta: string;
  ayuda: string;
}> = [
  { valor: 1, etiqueta: "No avanza", ayuda: "No debería avanzar" },
  { valor: 2, etiqueta: "Interesante", ayuda: "Interesante, sin urgencia" },
  { valor: 3, etiqueta: "Relevante", ayuda: "Aporta valor, podría esperar" },
  { valor: 4, etiqueta: "Alta prioridad", ayuda: "Debería avanzar pronto" },
  { valor: 5, etiqueta: "Top", ayuda: "Top / Impulsor: avanzar ya" },
];

export function etiquetaPuntaje(puntaje: number): string {
  return ESCALA_PUNTAJE.find((e) => e.valor === puntaje)?.etiqueta ?? String(puntaje);
}

export function prioridadSugerida(puntaje: number): Prioridad {
  if (puntaje >= 4) return "Alta";
  if (puntaje === 3) return "Media";
  return "Baja";
}
