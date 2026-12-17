"use client";

import { useEffect, useRef, useState } from "react";
import { PROPUESTAS } from "@/data/propuestas";
import {
  ACCIONES,
  SUGERENCIAS_CHAT,
  ejecutarAccion,
  responder,
  type AccionAgente,
  type AgentContext,
} from "@/lib/agent";
import type { VotoRegistro } from "@/lib/types";
import Markdown from "./Markdown";

interface Mensaje {
  id: number;
  role: "user" | "assistant";
  text: string;
  origen?: "local" | "openai" | "gemini";
}

interface Props {
  votos: VotoRegistro[];
  votante: string;
  onCerrar: () => void;
}

const BIENVENIDA: Mensaje = {
  id: 0,
  role: "assistant",
  origen: "local",
  text:
    "## Copiloto del Comité\n" +
    "Conozco las 37 propuestas, sus autores, las dos verticales, el detalle del CMS Multivertical y la votación actual.\n" +
    "- Usa las acciones rápidas de arriba.\n" +
    '- O pregunta, por ejemplo: "propuesta 12", "compara 21 y 22", "ideas de Valeria" o "qué falta por votar".',
};

const ETIQUETA_ORIGEN = { local: "Motor local", openai: "OpenAI", gemini: "Gemini" } as const;

export default function AgentPanel({ votos, votante, onCerrar }: Props) {
  const [mensajes, setMensajes] = useState<Mensaje[]>([BIENVENIDA]);
  const [texto, setTexto] = useState("");
  const [cargando, setCargando] = useState(false);
  const [motor, setMotor] = useState<"local" | "openai" | "gemini">("local");
  const fin = useRef<HTMLDivElement>(null);
  const contador = useRef(1);

  useEffect(() => {
    let vivo = true;
    fetch("/api/agent", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { motor?: "local" | "openai" | "gemini" } | null) => {
        if (vivo && d?.motor) setMotor(d.motor);
      })
      .catch(() => undefined);
    return () => {
      vivo = false;
    };
  }, []);

  useEffect(() => {
    // En el primer render no se desplaza, para que las acciones rápidas queden a la vista.
    if (mensajes.length > 1 || cargando) {
      fin.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }, [mensajes, cargando]);

  const ctx: AgentContext = { propuestas: PROPUESTAS, votos, votante };

  function agregar(m: Omit<Mensaje, "id">) {
    const id = contador.current++;
    setMensajes((prev) => [...prev, { ...m, id }]);
  }

  function accion(a: AccionAgente, etiqueta: string) {
    if (cargando) return;
    agregar({ role: "user", text: etiqueta });
    agregar({ role: "assistant", text: ejecutarAccion(a, ctx), origen: "local" });
  }

  async function enviar(pregunta: string) {
    const q = pregunta.trim();
    if (!q || cargando) return;
    setTexto("");
    const historial = mensajes
      .filter((m) => m.id !== 0)
      .slice(-6)
      .map((m) => ({ role: m.role, text: m.text }));
    agregar({ role: "user", text: q });
    setCargando(true);
    try {
      const res = await fetch("/api/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: q, historial, votos, votante }),
      });
      if (!res.ok) throw new Error(String(res.status));
      const data = (await res.json()) as { reply: string; source: Mensaje["origen"] };
      agregar({ role: "assistant", text: data.reply, origen: data.source ?? "local" });
    } catch {
      // Sin red o error del servidor: el motor local responde igualmente.
      agregar({ role: "assistant", text: responder(q, ctx), origen: "local" });
    } finally {
      setCargando(false);
    }
  }

  return (
    <aside
      aria-label="Copiloto agéntico"
      className="flex h-full min-h-0 flex-col border-l border-black bg-white"
    >
      <header className="flex shrink-0 items-center justify-between gap-2 border-b border-black bg-bg2 px-4 py-3">
        <div>
          <h2 className="titulo-soho text-lg">Copiloto <em>agéntico</em></h2>
          <p className="font-mono text-xs text-muted">Motor activo: {ETIQUETA_ORIGEN[motor].toLowerCase()}</p>
        </div>
        <button
          type="button"
          onClick={onCerrar}
          className="btn-o btn-sm xl:!hidden"
          aria-label="Cerrar copiloto"
        >
          Cerrar
        </button>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto">
      <div className="grid gap-2 border-b border-black p-3">
        {ACCIONES.map((a) => (
          <button
            key={a.id}
            type="button"
            disabled={cargando}
            onClick={() => accion(a.id, a.etiqueta)}
            className="btn-o !justify-start !text-left !font-sans !text-sm !font-semibold"
          >
            {a.etiqueta}
          </button>
        ))}
      </div>

      <div className="space-y-3 p-3" role="log" aria-live="polite">
        {mensajes.map((m) =>
          m.role === "user" ? (
            <div key={m.id} className="ml-8 border border-black bg-lima px-3 py-2 text-sm font-medium text-black">
              {m.text}
            </div>
          ) : (
            <div key={m.id} className="mr-2 border border-black bg-white px-3 py-2">
              <Markdown texto={m.text} />
              {m.origen && (
                <p className="mt-2 font-mono text-xs text-muted">{ETIQUETA_ORIGEN[m.origen]}</p>
              )}
            </div>
          ),
        )}
        {cargando && <p className="font-mono text-xs text-muted">Analizando…</p>}
        <div ref={fin} />
      </div>
      </div>

      <div className="shrink-0 border-t border-black p-3">
        <div className="mb-2 flex gap-2 overflow-x-auto pb-1">
          {SUGERENCIAS_CHAT.map((s) => (
            <button
              key={s}
              type="button"
              disabled={cargando}
              onClick={() => enviar(s)}
              className="chip shrink-0 whitespace-nowrap"
            >
              {s}
            </button>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void enviar(texto);
          }}
          className="flex gap-2"
        >
          <label htmlFor="chat-copiloto" className="sr-only">
            Pregunta al copiloto
          </label>
          <input
            id="chat-copiloto"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            maxLength={1500}
            placeholder="Pregunta sobre propuestas o votos"
            className="field flex-1"
          />
          <button
            type="submit"
            disabled={cargando || !texto.trim()}
            className="btn-g"
          >
            Enviar
          </button>
        </form>
      </div>
    </aside>
  );
}
