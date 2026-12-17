"use client";

import { useId, useState } from "react";
import { setVotante } from "@/lib/store";

interface Props {
  votante: string;
  conocidos: string[];
}

export default function VoterSelector({ votante, conocidos }: Props) {
  const listId = useId();
  const [editando, setEditando] = useState(false);
  const [texto, setTexto] = useState("");

  const mostrandoFormulario = editando || !votante;

  function confirmar(e: React.FormEvent) {
    e.preventDefault();
    if (!texto.trim()) return;
    setVotante(texto);
    setEditando(false);
    setTexto("");
  }

  if (!mostrandoFormulario) {
    return (
      <div className="flex items-center gap-2 text-sm">
        <span className="text-slate-300">Votando como</span>
        <span className="rounded-full bg-white px-3 py-1 font-semibold text-slate-900">{votante}</span>
        <button
          type="button"
          onClick={() => {
            setTexto(votante);
            setEditando(true);
          }}
          className="rounded-md px-2 py-1 text-xs font-semibold text-indigo-200 underline-offset-2 hover:underline"
        >
          Cambiar
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={confirmar} className="flex flex-wrap items-center gap-2">
      <label htmlFor={`votante-${listId}`} className="text-sm text-slate-200">
        Tu nombre
      </label>
      <input
        id={`votante-${listId}`}
        list={listId}
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        maxLength={60}
        placeholder="Escribe o elige tu nombre"
        autoComplete="off"
        className="w-56 rounded-lg border border-slate-500 bg-white px-3 py-1.5 text-sm text-slate-900 placeholder:text-slate-500"
      />
      <datalist id={listId}>
        {conocidos.map((n) => (
          <option key={n} value={n} />
        ))}
      </datalist>
      <button
        type="submit"
        disabled={!texto.trim()}
        className="rounded-lg bg-indigo-500 px-3 py-1.5 text-sm font-semibold text-white hover:bg-indigo-400 disabled:cursor-not-allowed disabled:bg-slate-600 disabled:text-slate-300"
      >
        Entrar
      </button>
      {editando && votante && (
        <button
          type="button"
          onClick={() => setEditando(false)}
          className="text-xs font-semibold text-slate-300 hover:underline"
        >
          Cancelar
        </button>
      )}
    </form>
  );
}
