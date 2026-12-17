"use client";

import { useRef, useState } from "react";
import {
  aCSV,
  aTSV,
  filasRanking,
  filasVotos,
  jsonExport,
} from "@/lib/exportSheets";
import type { PropuestaStats } from "@/lib/ranking";
import { resumenVotacion } from "@/lib/ranking";
import { importarVotos, resetearCompartido, resetearVotos, type EstadoSync } from "@/lib/store";
import { formatoNumero, parseAutor } from "@/lib/text";
import type { Vertical, VotoRegistro } from "@/lib/types";
import { MIN_COMITE, VERTICAL_INTERNA, VERTICAL_PRODUCTO } from "@/lib/types";
import { parsearImportacion } from "@/lib/votes";
import { ConsensoBadge } from "./Badges";

interface Props {
  stats: PropuestaStats[];
  votos: VotoRegistro[];
  sync: EstadoSync;
}

async function copiar(texto: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(texto);
    return true;
  } catch {
    const ta = document.createElement("textarea");
    ta.value = texto;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }
}

function descargar(nombre: string, contenido: string, mime: string, bom = false) {
  const blob = new Blob([bom ? "\uFEFF" : "", contenido], { type: `${mime};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = nombre;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function fechaArchivo(): string {
  return new Date().toISOString().slice(0, 16).replace(/[-:T]/g, "");
}

function Barra({ valor }: { valor: number }) {
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200" aria-hidden>
      <div className="h-full rounded-full bg-indigo-600" style={{ width: `${(valor / 5) * 100}%` }} />
    </div>
  );
}

function SeccionVertical({
  vertical,
  stats,
  acento,
}: {
  vertical: Vertical;
  stats: PropuestaStats[];
  acento: string;
}) {
  const conVotos = stats.filter((s) => s.n > 0);
  const sinVotos = stats.filter((s) => s.n === 0);
  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <header className={`rounded-t-2xl px-5 py-3 ${acento}`}>
        <h2 className="text-base font-bold">{vertical}</h2>
        <p className="text-xs opacity-90">
          {conVotos.length} de {stats.length} con votos
        </p>
      </header>
      {conVotos.length === 0 ? (
        <p className="px-5 py-6 text-sm text-slate-600">Aún no hay votos en esta vertical.</p>
      ) : (
        <ol className="divide-y divide-slate-100">
          {conVotos.map((s) => (
            <li key={s.propuesta.id} className="grid grid-cols-[2.5rem_1fr] gap-3 px-5 py-3 sm:grid-cols-[2.5rem_1fr_11rem]">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-sm font-bold text-white">
                {s.posicionVertical}
              </span>
              <div className="min-w-0">
                <p className="font-semibold leading-snug text-slate-900">
                  <span className="text-slate-600">ID {s.propuesta.id} · </span>
                  {s.propuesta.titulo}
                </p>
                <p className="mt-0.5 text-xs text-slate-700">
                  {parseAutor(s.propuesta.autor).nombre} · {s.propuesta.tema}
                </p>
                <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                  <ConsensoBadge consenso={s.consenso} />
                  <span className="text-xs text-slate-700">
                    {s.altaPrioridad} de prioridad alta · rango {s.min}–{s.max}
                  </span>
                </div>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <div className="flex items-baseline justify-between">
                  <span className="text-xl font-bold text-slate-900">
                    {formatoNumero(s.promedio, 2, true)}
                  </span>
                  <span className="text-xs text-slate-700">
                    {s.n} {s.n === 1 ? "voto" : "votos"}
                  </span>
                </div>
                <Barra valor={s.promedio ?? 0} />
              </div>
            </li>
          ))}
        </ol>
      )}
      {sinVotos.length > 0 && (
        <details className="border-t border-slate-100 px-5 py-3 text-sm">
          <summary className="cursor-pointer font-semibold text-slate-700">
            Sin votos ({sinVotos.length})
          </summary>
          <ul className="mt-2 space-y-1 text-slate-700">
            {sinVotos.map((s) => (
              <li key={s.propuesta.id}>
                <span className="font-semibold">ID {s.propuesta.id}</span> {s.propuesta.titulo}{" "}
                <span className="text-xs text-slate-600">({s.propuesta.estadoInicial})</span>
              </li>
            ))}
          </ul>
        </details>
      )}
    </section>
  );
}

export default function RankingView({ stats, votos, sync }: Props) {
  const [coma, setComa] = useState(true);
  const [aviso, setAviso] = useState<{ texto: string; error: boolean } | null>(null);
  const [confirmando, setConfirmando] = useState(false);
  const [codigo, setCodigo] = useState("");
  const inputArchivo = useRef<HTMLInputElement>(null);

  const { totalVotos, totalVotantes } = resumenVotacion(votos);
  const opciones = { comaDecimal: coma };
  const titulos = new Map(stats.map((s) => [s.propuesta.id, s.propuesta.titulo]));

  function mostrar(texto: string, error = false) {
    setAviso({ texto, error });
    setTimeout(() => setAviso(null), 4000);
  }

  async function copiarTSV(tipo: "ranking" | "votos") {
    const filas = tipo === "ranking" ? filasRanking(stats) : filasVotos(votos, titulos);
    const ok = await copiar(aTSV(filas, opciones));
    mostrar(
      ok
        ? `TSV copiado (${filas.length - 1} filas). Pega en la celda A1 de Google Sheets.`
        : "No se pudo copiar. Usa la descarga CSV.",
      !ok,
    );
  }

  function bajarCSV(tipo: "ranking" | "votos") {
    const filas = tipo === "ranking" ? filasRanking(stats) : filasVotos(votos, titulos);
    descargar(`comite-soho-${tipo}-${fechaArchivo()}.csv`, aCSV(filas, opciones), "text/csv", true);
  }

  function bajarJSON() {
    descargar(`comite-soho-votos-${fechaArchivo()}.json`, jsonExport(votos, stats), "application/json");
  }

  async function importar(e: React.ChangeEvent<HTMLInputElement>) {
    const archivo = e.target.files?.[0];
    e.target.value = "";
    if (!archivo) return;
    if (archivo.size > 2_000_000) {
      mostrar("El archivo es demasiado grande (máx. 2 MB).", true);
      return;
    }
    try {
      const { votos: nuevos, descartados } = parsearImportacion(await archivo.text());
      if (nuevos.length === 0) {
        mostrar("No se encontraron votos válidos en el archivo.", true);
        return;
      }
      const agregados = importarVotos(nuevos);
      mostrar(
        `Importados ${nuevos.length} votos (${agregados} nuevos)${descartados ? `, ${descartados} descartados` : ""}.`,
      );
    } catch {
      mostrar("El archivo no es un JSON válido exportado por este portal.", true);
    }
  }

  async function confirmarReset() {
    if (sync.modo === "compartido") {
      const r = await resetearCompartido(codigo);
      mostrar(r.mensaje, !r.ok);
      if (r.ok) {
        setConfirmando(false);
        setCodigo("");
      }
      return;
    }
    resetearVotos();
    setConfirmando(false);
    mostrar("Votos locales borrados.");
  }

  const boton =
    "rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900 shadow-sm hover:bg-slate-50";

  return (
    <div className="space-y-5">
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Ranking y consenso en vivo</h2>
            <p className="text-sm text-slate-700">
              {totalVotos} {totalVotos === 1 ? "voto" : "votos"} de {totalVotantes}{" "}
              {totalVotantes === 1 ? "votante" : "votantes"}. Orden por promedio y, a igualdad, por
              cantidad de votos.
            </p>
          </div>
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold ${totalVotantes >= MIN_COMITE ? "bg-emerald-100 text-emerald-900" : "bg-amber-100 text-amber-900"}`}
          >
            {totalVotantes >= MIN_COMITE
              ? "Mínimo de integrantes alcanzado"
              : `Preliminar: faltan ${MIN_COMITE - totalVotantes} votantes para ${MIN_COMITE}`}
          </span>
        </div>

        {sync.modo === "local" && (
          <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-950">
            Modo local: este ranking sólo incluye los votos hechos en este navegador. Para
            consolidar al comité, cada integrante descarga su JSON y quien coordina lo importa
            aquí, o se configura el almacén compartido (ver README).
          </p>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button type="button" className={`${boton} !border-indigo-700 !bg-indigo-700 !text-white hover:!bg-indigo-800`} onClick={() => copiarTSV("ranking")}>
            Copiar para Google Sheets (TSV)
          </button>
          <button type="button" className={boton} onClick={() => copiarTSV("votos")}>
            Copiar votos (TSV)
          </button>
          <button type="button" className={boton} onClick={() => bajarCSV("ranking")}>
            CSV ranking
          </button>
          <button type="button" className={boton} onClick={() => bajarCSV("votos")}>
            CSV votos
          </button>
          <button type="button" className={boton} onClick={bajarJSON}>
            JSON
          </button>
          <button type="button" className={boton} onClick={() => inputArchivo.current?.click()}>
            Importar JSON
          </button>
          <input
            ref={inputArchivo}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={importar}
            aria-label="Importar votos desde JSON"
          />
          <label className="ml-auto flex items-center gap-2 text-sm text-slate-800">
            Decimales
            <select
              value={coma ? "coma" : "punto"}
              onChange={(e) => setComa(e.target.value === "coma")}
              className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm"
            >
              <option value="coma">Coma (4,5)</option>
              <option value="punto">Punto (4.5)</option>
            </select>
          </label>
        </div>

        <div className="mt-3 min-h-6 text-sm" aria-live="polite">
          {aviso && (
            <span className={aviso.error ? "font-semibold text-rose-800" : "font-semibold text-emerald-800"}>
              {aviso.texto}
            </span>
          )}
        </div>

        <div className="mt-2 border-t border-slate-100 pt-3">
          {!confirmando ? (
            <button
              type="button"
              onClick={() => setConfirmando(true)}
              disabled={totalVotos === 0 && sync.modo !== "compartido"}
              className="text-sm font-semibold text-rose-800 hover:underline disabled:cursor-not-allowed disabled:text-slate-400 disabled:no-underline"
            >
              Resetear votos de prueba
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-2 rounded-lg bg-rose-50 p-3 text-sm text-rose-950">
              <span className="font-semibold">
                {sync.modo === "compartido"
                  ? "Esto borra los votos de todo el comité. Ingresa el código de administrador:"
                  : `¿Borrar los ${totalVotos} votos guardados en este navegador?`}
              </span>
              {sync.modo === "compartido" && (
                <input
                  type="password"
                  value={codigo}
                  onChange={(e) => setCodigo(e.target.value)}
                  placeholder="Código"
                  aria-label="Código de administrador"
                  className="rounded-lg border border-rose-300 bg-white px-2 py-1.5 text-sm"
                />
              )}
              <button
                type="button"
                onClick={confirmarReset}
                className="rounded-lg bg-rose-700 px-3 py-1.5 font-semibold text-white hover:bg-rose-800"
              >
                Sí, borrar
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmando(false);
                  setCodigo("");
                }}
                className="rounded-lg border border-rose-300 bg-white px-3 py-1.5 font-semibold"
              >
                Cancelar
              </button>
            </div>
          )}
        </div>
      </section>

      <div className="grid gap-5 xl:grid-cols-2">
        <SeccionVertical
          vertical={VERTICAL_PRODUCTO}
          stats={stats.filter((s) => s.propuesta.vertical === VERTICAL_PRODUCTO)}
          acento="bg-indigo-700 text-white"
        />
        <SeccionVertical
          vertical={VERTICAL_INTERNA}
          stats={stats.filter((s) => s.propuesta.vertical === VERTICAL_INTERNA)}
          acento="bg-teal-700 text-white"
        />
      </div>
    </div>
  );
}
