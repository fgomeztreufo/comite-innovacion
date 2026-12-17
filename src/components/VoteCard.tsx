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

// Escala 1 a 5 en el lenguaje del Design System: cuadrados con borde de 1px.
// Hover lima, seleccionado negro con texto blanco (alto contraste, sin depender del color).
const CLASE_PUNTAJE =
  "border border-black bg-white text-black hover:bg-lima data-[activo=true]:bg-black data-[activo=true]:text-white";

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
      <div role="radiogroup" aria-label="Puntaje" className="grid grid-cols-5 gap-2">
        {ESCALA_PUNTAJE.map((e) => (
          <button
            key={e.valor}
            type="button"
            role="radio"
            aria-checked={puntaje === e.valor}
            title={e.ayuda}
            data-activo={puntaje === e.valor}
            onClick={() => elegir(e.valor)}
            className={`flex min-h-14 cursor-pointer flex-col items-center justify-center px-1 py-1.5 text-center transition-colors ${CLASE_PUNTAJE}`}
          >
            <span className="text-xl font-bold leading-none">{e.valor}</span>
            <span className="mt-1 font-mono text-xs leading-tight">{e.etiqueta}</span>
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
          className="field flex-1"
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
          className="field sm:!w-auto"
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
          className="btn-g"
        >
          {miVoto ? "Actualizar voto" : "Guardar voto"}
        </button>
        <span className="font-mono text-xs text-muted" aria-live="polite">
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
      className={`card flex flex-col p-5 ${esCms ? "shadow-[0_0_0_1px_#000]" : ""}`}
    >
      <header className="flex flex-wrap items-center gap-2">
        <span className="bg-black px-2 py-1 font-mono text-xs font-semibold text-white">
          ID {p.id}
        </span>
        <VerticalBadge vertical={p.vertical} />
        <EstadoBadge estado={p.estadoInicial} />
        {esCms && (
          <span className="tag !bg-lima font-semibold">Entrada tardía</span>
        )}
      </header>

      <p className="slabel mt-4">{p.tema}</p>
      <h3 className="mt-2 text-xl font-bold leading-tight tracking-tight text-black">{p.titulo}</h3>
      <p className="mt-2 text-sm leading-relaxed text-text">{p.descripcion}</p>

      {esCms && (
        <div className="mt-3 border border-black bg-bg2 p-4 text-sm text-text">
          <p className="font-mono text-xs font-semibold text-black">Ficha técnica</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {CMS_DETALLE.stack.map((t) => (
              <span
                key={t}
                className="tag font-semibold"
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
          <dt className="font-mono text-xs text-muted">Autor</dt>
          <dd className="flex flex-wrap items-center gap-2 font-semibold text-black">
            {autor.nombre}
            <RolBadge autor={autor} />
          </dd>
        </div>
        <div>
          <dt className="inline font-mono text-xs text-muted">Enfoque </dt>
          <dd className="inline text-text">{p.enfoque}</dd>
        </div>
        {p.notas && (
          <div className="border-l-2 border-black bg-bg2 px-3 py-2 text-text">
            <dt className="inline font-mono text-xs text-muted">Nota </dt>
            <dd className="inline">{p.notas}</dd>
          </div>
        )}
      </dl>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <PotencialBadge potencial={p.potencial} />
        <span className="tag !bg-bg2">
          {stats.n === 0
            ? "Sin votos"
            : `Promedio ${formatoNumero(stats.promedio, 1, true)} · ${stats.n} ${stats.n === 1 ? "voto" : "votos"}`}
        </span>
        {stats.n > 1 && <ConsensoBadge consenso={stats.consenso} />}
      </div>

      <div className="mt-4 border-t border-black pt-4">
        <FormularioVoto
          key={`${votante}|${miVoto?.timestamp ?? "nuevo"}`}
          propuestaId={p.id}
          votante={votante}
          miVoto={miVoto}
        />
      </div>

      {comentarios.length > 0 && (
        <details className="mt-3 text-sm">
          <summary className="cursor-pointer font-mono text-xs font-semibold text-black underline underline-offset-2">
            Comentarios del comité ({comentarios.length})
          </summary>
          <ul className="mt-2 space-y-1.5">
            {comentarios.map((v) => (
              <li key={v.id} className="bg-bg2 px-3 py-2 text-text">
                <span className="font-semibold">{v.votante}</span>{" "}
                <span className="text-muted">({etiquetaPuntaje(v.puntaje)})</span>: {v.comentario}
              </li>
            ))}
          </ul>
        </details>
      )}
    </article>
  );
}
