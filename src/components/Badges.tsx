import type { Consenso } from "@/lib/ranking";
import type { AutorInfo } from "@/lib/text";
import type { EstadoSeleccion, PotencialImpacto, Vertical } from "@/lib/types";
import { VERTICAL_PRODUCTO } from "@/lib/types";

const base = "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold";

export function VerticalBadge({ vertical }: { vertical: Vertical }) {
  const producto = vertical === VERTICAL_PRODUCTO;
  return (
    <span
      className={`${base} ${producto ? "bg-indigo-100 text-indigo-900" : "bg-teal-100 text-teal-900"}`}
    >
      {vertical}
    </span>
  );
}

const COLOR_POTENCIAL: Record<PotencialImpacto, string> = {
  "Muy alto": "bg-rose-100 text-rose-900",
  Alto: "bg-orange-100 text-orange-900",
  "Medio-Alto": "bg-amber-100 text-amber-900",
  Medio: "bg-slate-200 text-slate-800",
};

export function PotencialBadge({ potencial }: { potencial: PotencialImpacto }) {
  return <span className={`${base} ${COLOR_POTENCIAL[potencial]}`}>Impacto: {potencial}</span>;
}

export function EstadoBadge({ estado }: { estado: EstadoSeleccion }) {
  return (
    <span
      className={`${base} ${
        estado === "Preseleccionada"
          ? "bg-emerald-100 text-emerald-900"
          : "border border-slate-300 bg-white text-slate-700"
      }`}
    >
      {estado}
    </span>
  );
}

const COLOR_ROL: Record<NonNullable<AutorInfo["rol"]>, string> = {
  lidera: "bg-violet-600 text-white",
  participa: "bg-sky-600 text-white",
  prueba: "bg-cyan-600 text-white",
  piloto: "bg-fuchsia-600 text-white",
  tardia: "bg-amber-500 text-slate-900",
};

export function RolBadge({ autor }: { autor: AutorInfo }) {
  if (!autor.rol || !autor.rolEtiqueta) return null;
  return <span className={`${base} ${COLOR_ROL[autor.rol]}`}>{autor.rolEtiqueta}</span>;
}

const COLOR_CONSENSO: Record<Consenso, string> = {
  "Sin votos": "bg-slate-100 text-slate-600",
  "Pocos votos": "bg-slate-200 text-slate-800",
  "Alto consenso": "bg-emerald-100 text-emerald-900",
  "Consenso moderado": "bg-sky-100 text-sky-900",
  Dividido: "bg-rose-100 text-rose-900",
};

export function ConsensoBadge({ consenso }: { consenso: Consenso }) {
  return <span className={`${base} ${COLOR_CONSENSO[consenso]}`}>{consenso}</span>;
}
