import type { Consenso } from "@/lib/ranking";
import type { AutorInfo } from "@/lib/text";
import type { EstadoSeleccion, PotencialImpacto, Vertical } from "@/lib/types";
import { VERTICAL_PRODUCTO } from "@/lib/types";

// Tags de la piel A-Lima: mono 12px, borde 1px negro, radio 20px. El lima marca lo importante.
const base = "tag";

export function VerticalBadge({ vertical }: { vertical: Vertical }) {
  const producto = vertical === VERTICAL_PRODUCTO;
  return <span className={`${base} ${producto ? "!bg-lima" : ""}`}>{vertical}</span>;
}

const COLOR_POTENCIAL: Record<PotencialImpacto, string> = {
  "Muy alto": "!bg-black !text-white",
  Alto: "!bg-lima",
  "Medio-Alto": "!bg-bg3",
  Medio: "!border-line",
};

export function PotencialBadge({ potencial }: { potencial: PotencialImpacto }) {
  return <span className={`${base} ${COLOR_POTENCIAL[potencial]}`}>Impacto: {potencial}</span>;
}

export function EstadoBadge({ estado }: { estado: EstadoSeleccion }) {
  return (
    <span className={`${base} ${estado === "Preseleccionada" ? "!bg-bg2" : "!border-line !text-muted"}`}>
      {estado}
    </span>
  );
}

const COLOR_ROL: Record<NonNullable<AutorInfo["rol"]>, string> = {
  lidera: "!bg-black !text-white",
  participa: "!bg-bg3",
  prueba: "!bg-bg3",
  piloto: "!bg-bg3",
  tardia: "!bg-lima",
};

export function RolBadge({ autor }: { autor: AutorInfo }) {
  if (!autor.rol || !autor.rolEtiqueta) return null;
  return <span className={`${base} ${COLOR_ROL[autor.rol]}`}>{autor.rolEtiqueta}</span>;
}

const COLOR_CONSENSO: Record<Consenso, string> = {
  "Sin votos": "!border-line !text-muted",
  "Pocos votos": "!bg-bg3",
  "Alto consenso": "!bg-lima",
  "Consenso moderado": "!bg-bg2",
  Dividido: "!bg-pink",
};

export function ConsensoBadge({ consenso }: { consenso: Consenso }) {
  return <span className={`${base} ${COLOR_CONSENSO[consenso]}`}>{consenso}</span>;
}
