"use client";

import { useState } from "react";
import { CMS_DETALLE } from "@/data/propuestas";
import type { PropuestaStats } from "@/lib/ranking";
import { guardarVoto } from "@/lib/store";
import { parseAutor, formatoNumero } from "@/lib/text";
import type { Prioridad, VotoRegistro } from "@/lib/types";
import { ESCALA_PUNTAJE, etiquetaPuntaje, prioridadSugerida } from "@/lib/types";
import { MAX_COMENTARIO } from "@/lib/votes";
import {
  ConsensoBadge,
  EstadoBadge,
  PotencialBadge,
  RolBadge,
  VerticalBadge,
} from "./Badges";

interface Props {
  stats: PropuestaStats;
  votante: string;
  miVoto: VotoRegistro | undefined;
}

const COLOR_PUNTAJE: Record<number, string> = {
  1: "border-rose-300 bg-rose-50 text-rose-900 data-[activo=true]:bg-rose-600 data-[activo=true]:text-white",
  2: "border-orange-300 bg-orange-50 text-orange-900 data-[activo=true]:bg-orange-500 data-[activo=true]:text-white",
  3: "border-amber-300 bg-amber-50 text-amber-900 data-[activo=true]:bg-amber-500 data-[activo=true]:text-slate-900",
  4: "border-emerald-300 bg-emerald-50 text-emerald-900 data-[activo=true]:bg-emerald-600 data-[activo=true]:text-white",
  5: "border-indigo-300 bg-indigo-50 text-indigo-900 data-[activo=true]:bg-indigo-700 data-[activo=true]:text-white",
};

function FormularioVoto({
  propuestaId,
  votante,
  miVoto,
}: {
  propuestaId: string;
  votante: string;
  miVoto: VotoRegistro | undefined;
}) {
  const [puntaje, setPuntaje] = useState<number | null>(miVoto?.puntaje ?? null);
  const [prioridad, setPrioridad] = useState<Prioridad>(miVoto?.prioridad ?? "Media");
  const [prioridadManual, setPrioridadManual] = useState(miVoto !== undefined);
  const [comentario, setComentario] = useState(miVoto?.comentario ?? "");
  const [guardado, setGuardado] = useState(false);

  const sinVotante = !votante.trim();
  const sinCambios =
    miVoto !== undefined &&
    miVoto.puntaje === puntaje &&
    miVoto.prioridad === prioridad &&
    miVoto.comentario === comentario;

  function elegir(valor: number) {
    setPuntaje(valor);
    if (!prioridadManual) setPrioridad(prioridadSugerida(valor));
    setGuardado(false);
  }

  function enviar(e: React.FormEvent) {
    e.preventDefault();
    if (puntaje === null || sinVotante) return;
    const v = guardarVoto({ propuestaId, votante, puntaje, prioridad, comentario: comentario.trim() });
    if (v) {
      setGuardado(true);
      setTimeout(() => setGuardado(false), 2500);
    }
  }

  return (
    <form onSubmit={enviar} className="space-y-3" aria-label={`Votar propuesta ${propuestaId}`}>
      <div role="radiogroup" aria-label="Puntaje" className="grid grid-cols-5 gap-1.5">
        {ESCALA_PUNTAJE.map((e) => (
          <button
            key={e.valor}
            type="button"
            role="radio"
            aria-checked={puntaje === e.valor}
            title={e.ayuda}
            data-activo={puntaje === e.valor}
            onClick={() => elegir(e.valor)}
            className={`flex min-h-14 flex-col items-center justify-center rounded-lg border px-1 py-1.5 text-center transition ${COLOR_PUNTAJE[e.valor]} ${puntaje === e.valor ? "ring-2 ring-offset-1 ring-slate-900" : "hover:brightness-95"}`}
          >
            <span className="text-lg font-bold leading-none">{e.valor}</span>
            <span className="mt-0.5 text-[11px] font-medium leading-tight">{e.etiqueta}</span>
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-2 sm:flex-row">
        <label className="sr-only" htmlFor={`com-${propuestaId}`}>
          Comentario breve
        </label>
        <input
          id={`com-${propuestaId}`}
          type="text"
          value={comentario}
          maxLength={MAX_COMENTARIO}
          onChange={(e) => {
            setComentario(e.target.value);
            setGuardado(false);
          }}
          placeholder="Justificación breve (opcional)"
          className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-500"
        />
        <label className="sr-only" htmlFor={`pri-${propuestaId}`}>
          Prioridad
        </label>
        <select
          id={`pri-${propuestaId}`}
          value={prioridad}
          onChange={(e) => {
            setPrioridad(e.target.value as Prioridad);
            setPrioridadManual(true);
            setGuardado(false);
          }}
          className="rounded-lg border border-slate-300 bg-white px-2 py-2 text-sm text-slate-900"
        >
          <option value="Alta">Prioridad alta</option>
          <option value="Media">Prioridad media</option>
          <option value="Baja">Prioridad baja</option>
        </select>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={sinVotante || puntaje === null || sinCambios}
          className="rounded-lg bg-indigo-700 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-800 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600"
        >
          {miVoto ? "Actualizar voto" : "Guardar voto"}
        </button>
        <span className="text-xs text-slate-600" aria-live="polite">
          {guardado
            ? "Voto guardado"
            : sinVotante
              ? "Elige tu nombre arriba para votar"
              : puntaje === null
                ? "Elige un puntaje"
                : miVoto
                  ? `Tu voto: ${etiquetaPuntaje(miVoto.puntaje)}`
                  : ""}
        </span>
      </div>
    </form>
  );
}

export default function VoteCard({ stats, votante, miVoto }: Props) {
  const p = stats.propuesta;
  const autor = parseAutor(p.autor);
  const esCms = p.id === CMS_DETALLE.id;
  const comentarios = stats.votos.filter((v) => v.comentario.trim());

  return (
    <article
      id={`propuesta-${p.id}`}
      className={`flex flex-col rounded-2xl border bg-white p-5 shadow-sm ${esCms ? "border-amber-400 ring-1 ring-amber-300" : "border-slate-200"}`}
    >
      <header className="flex flex-wrap items-center gap-2">
        <span className="rounded-md bg-slate-900 px-2 py-1 text-xs font-bold tracking-wide text-white">
          ID {p.id}
        </span>
        <VerticalBadge vertical={p.vertical} />
        <EstadoBadge estado={p.estadoInicial} />
        {esCms && (
          <span className="inline-flex items-center rounded-full bg-amber-400 px-2.5 py-0.5 text-xs font-bold text-slate-900">
            Entrada tardía
          </span>
        )}
      </header>

      <p className="mt-3 text-xs font-medium uppercase tracking-wide text-slate-600">{p.tema}</p>
      <h3 className="mt-1 text-lg font-bold leading-snug text-slate-900">{p.titulo}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-700">{p.descripcion}</p>

      {esCms && (
        <div className="mt-3 rounded-xl border border-amber-300 bg-amber-50 p-3 text-sm text-slate-800">
          <p className="font-semibold text-amber-950">Ficha técnica</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {CMS_DETALLE.stack.map((t) => (
              <span
                key={t}
                className="rounded-md bg-white px-2 py-0.5 text-xs font-semibold text-slate-900 ring-1 ring-amber-300"
              >
                {t}
              </span>
            ))}
          </div>
          <ul className="mt-2 list-disc space-y-0.5 pl-5">
            <li>{CMS_DETALLE.arquitectura}</li>
            <li>{CMS_DETALLE.aislamiento}</li>
            <li>{CMS_DETALLE.configuracion}</li>
          </ul>
        </div>
      )}

      <dl className="mt-3 space-y-1.5 text-sm">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <dt className="font-semibold text-slate-900">Autor:</dt>
          <dd className="flex flex-wrap items-center gap-2 text-slate-800">
            {autor.nombre}
            <RolBadge autor={autor} />
          </dd>
        </div>
        <div>
          <dt className="inline font-semibold text-slate-900">Enfoque: </dt>
          <dd className="inline text-slate-800">{p.enfoque}</dd>
        </div>
        {p.notas && (
          <div className="rounded-md bg-amber-50 px-2 py-1 text-amber-950">
            <dt className="inline font-semibold">Nota: </dt>
            <dd className="inline">{p.notas}</dd>
          </div>
        )}
      </dl>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <PotencialBadge potencial={p.potencial} />
        <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-800">
          {stats.n === 0
            ? "Sin votos"
            : `Promedio ${formatoNumero(stats.promedio, 1, true)} · ${stats.n} ${stats.n === 1 ? "voto" : "votos"}`}
        </span>
        {stats.n > 1 && <ConsensoBadge consenso={stats.consenso} />}
      </div>

      <div className="mt-4 border-t border-slate-200 pt-4">
        <FormularioVoto
          key={`${votante}|${miVoto?.timestamp ?? "nuevo"}`}
          propuestaId={p.id}
          votante={votante}
          miVoto={miVoto}
        />
      </div>

      {comentarios.length > 0 && (
        <details className="mt-3 text-sm">
          <summary className="cursor-pointer font-semibold text-indigo-800">
            Comentarios del comité ({comentarios.length})
          </summary>
          <ul className="mt-2 space-y-1.5">
            {comentarios.map((v) => (
              <li key={v.id} className="rounded-md bg-slate-50 px-3 py-2 text-slate-800">
                <span className="font-semibold">{v.votante}</span>{" "}
                <span className="text-slate-600">({etiquetaPuntaje(v.puntaje)})</span>: {v.comentario}
              </li>
            ))}
          </ul>
        </details>
      )}
    </article>
  );
}
