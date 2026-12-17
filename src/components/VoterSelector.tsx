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
        <span className="font-mono text-xs text-muted">Votando como</span>
        <span className="tag !bg-lima font-semibold">{votante}</span>
        <button
          type="button"
          onClick={() => {
            setTexto(votante);
            setEditando(true);
          }}
          className="font-mono text-xs text-black underline underline-offset-2 hover:bg-lima"
        >
          Cambiar
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={confirmar} className="flex flex-wrap items-center gap-2">
      <label htmlFor={`votante-${listId}`} className="font-mono text-xs text-black">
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
        className="field !w-56"
      />
      <datalist id={listId}>
        {conocidos.map((n) => (
          <option key={n} value={n} />
        ))}
      </datalist>
      <button type="submit" disabled={!texto.trim()} className="btn-g">
        Entrar
      </button>
      {editando && votante && (
        <button
          type="button"
          onClick={() => setEditando(false)}
          className="font-mono text-xs text-black underline underline-offset-2 hover:bg-lima"
        >
          Cancelar
        </button>
      )}
    </form>
  );
}
