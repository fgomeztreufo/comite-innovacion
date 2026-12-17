"use client";

import { useEffect, useMemo, useState } from "react";
import { PROPUESTAS } from "@/data/propuestas";
import {
  calcularStats,
  normalizarVotante,
  resumenVotacion,
  topVertical,
} from "@/lib/ranking";
import { sincronizar, useEstadoSync, useVotante, useVotos } from "@/lib/store";
import { normalizar } from "@/lib/text";
import { VERTICAL_INTERNA, VERTICAL_PRODUCTO } from "@/lib/types";
import AgentPanel from "./AgentPanel";
import KpiBar from "./KpiBar";
import Onboarding from "./Onboarding";
import RankingView from "./RankingView";
import VoteCard from "./VoteCard";
import VoterSelector from "./VoterSelector";

type Filtro = "todas" | "pre" | "producto" | "interna" | "sin";
type Vista = "votar" | "ranking";

const INTERVALO_SYNC_MS = 8000;

interface Props {
  /** Persona autenticada con Google. `null` sólo en `next dev` sin configurar el acceso. */
  usuario: { nombre: string; email: string } | null;
}

async function cerrarSesion() {
  try {
    await fetch("/api/auth/logout", { method: "POST" });
  } finally {
    window.location.reload();
  }
}

export default function ComiteApp({ usuario }: Props) {
  const votos = useVotos();
  const votanteManual = useVotante();
  // Con sesión, el nombre viene de la cuenta de Google y no se puede cambiar.
  const votante = usuario ? usuario.nombre : votanteManual;
  const sync = useEstadoSync();
  const [vista, setVista] = useState<Vista>("votar");
  const [filtro, setFiltro] = useState<Filtro>("pre");
  const [busqueda, setBusqueda] = useState("");
  const [soloPendientes, setSoloPendientes] = useState(false);
  const [agenteAbierto, setAgenteAbierto] = useState(false);
  const [guiaManual, setGuiaManual] = useState(false);

  // Sincroniza con el almacén compartido (si está configurado) mientras la pestaña está visible.
  useEffect(() => {
    void sincronizar();
    const t = setInterval(() => {
      if (document.visibilityState === "visible") void sincronizar();
    }, INTERVALO_SYNC_MS);
    const onVisible = () => {
      if (document.visibilityState === "visible") void sincronizar();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      clearInterval(t);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  const stats = useMemo(() => calcularStats(PROPUESTAS, votos), [votos]);
  const { totalVotos, totalVotantes } = useMemo(() => resumenVotacion(votos), [votos]);

  const votanteNorm = normalizarVotante(votante);
  const misVotos = useMemo(() => {
    const m = new Map<string, (typeof votos)[number]>();
    if (!votanteNorm) return m;
    for (const v of votos) if (normalizarVotante(v.votante) === votanteNorm) m.set(v.propuestaId, v);
    return m;
  }, [votos, votanteNorm]);

  const conocidos = useMemo(() => {
    const porClave = new Map<string, string>();
    for (const v of votos) porClave.set(normalizarVotante(v.votante), v.votante);
    return [...porClave.values()].sort((a, b) => a.localeCompare(b, "es"));
  }, [votos]);

  const conteos = useMemo(
    () => ({
      todas: PROPUESTAS.length,
      pre: PROPUESTAS.filter((p) => p.estadoInicial === "Preseleccionada").length,
      producto: PROPUESTAS.filter((p) => p.vertical === VERTICAL_PRODUCTO).length,
      interna: PROPUESTAS.filter((p) => p.vertical === VERTICAL_INTERNA).length,
      sin: PROPUESTAS.filter((p) => p.estadoInicial === "Sin seleccionar").length,
    }),
    [],
  );

  const visibles = useMemo(() => {
    const q = normalizar(busqueda);
    // Se conserva el orden por ID para que la lista no salte mientras se vota.
    return stats
      .filter((s) => {
        const p = s.propuesta;
        if (filtro === "pre" && p.estadoInicial !== "Preseleccionada") return false;
        if (filtro === "sin" && p.estadoInicial !== "Sin seleccionar") return false;
        if (filtro === "producto" && p.vertical !== VERTICAL_PRODUCTO) return false;
        if (filtro === "interna" && p.vertical !== VERTICAL_INTERNA) return false;
        if (soloPendientes && misVotos.has(p.id)) return false;
        if (!q) return true;
        return normalizar(
          `${p.id} ${p.tema} ${p.titulo} ${p.autor} ${p.descripcion} ${p.enfoque}`,
        ).includes(q);
      })
      .sort((a, b) => a.propuesta.id.localeCompare(b.propuesta.id));
  }, [stats, filtro, busqueda, soloPendientes, misVotos]);

  const tabs: Array<{ id: Filtro; etiqueta: string; n: number }> = [
    { id: "todas", etiqueta: "Todas", n: conteos.todas },
    { id: "pre", etiqueta: "Preseleccionadas", n: conteos.pre },
    { id: "producto", etiqueta: "Producto / Monetización", n: conteos.producto },
    { id: "interna", etiqueta: "Aceleración Interna (Herramientas)", n: conteos.interna },
    { id: "sin", etiqueta: "Solo Sin Seleccionar", n: conteos.sin },
  ];

  const estadoSync =
    sync.modo === "compartido"
      ? sync.error
        ? { texto: "Compartido: reconectando…", clase: "!bg-bg3" }
        : { texto: `Comité sincronizado${sync.ultima ? ` · ${sync.ultima}` : ""}`, clase: "!bg-lima" }
      : sync.modo === "local"
        ? { texto: "Modo local: votos sólo en este navegador", clase: "!bg-bg3" }
        : { texto: "Conectando…", clase: "!border-line !text-muted" };

  return (
    <div className="flex min-h-screen flex-col xl:flex-row">
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="border-b border-black bg-white">
          <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
            <div className="flex items-center gap-5">
              <picture>
                <source media="(max-width: 768px)" srcSet="/soho-logo-compact.svg" />
                {/* Logo oficial SOHO: no se estira ni se recolorea. */}
                <img src="/soho-logo.svg" alt="SOHO, Business first, AI Driven." className="h-8 w-auto" />
              </picture>
              <div className="border-l border-black pl-5">
                <p className="slabel">Assessment IA 2027</p>
                <h1 className="titulo-soho mt-1 text-2xl sm:text-3xl">
                  <span className="sr-only">SOHO </span>Comité de Innovación <em>Votación y Priorización</em>
                </h1>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <span className={`tag ${estadoSync.clase}`}>{estadoSync.texto}</span>
              <button type="button" onClick={() => setGuiaManual(true)} className="btn-o btn-sm">
                Guía
              </button>
              {usuario ? (
                <div className="flex flex-wrap items-center gap-2 text-sm">
                  <span className="font-mono text-xs text-muted">Votando como</span>
                  <span className="tag !bg-lima font-semibold" title={usuario.email}>
                    {usuario.nombre}
                  </span>
                  <button
                    type="button"
                    onClick={() => void cerrarSesion()}
                    className="font-mono text-xs text-black underline underline-offset-2 hover:bg-lima"
                  >
                    Cerrar sesión
                  </button>
                </div>
              ) : (
                <VoterSelector votante={votante} conocidos={conocidos} />
              )}
              <button
                type="button"
                onClick={() => setAgenteAbierto(true)}
                className="btn-g xl:!hidden"
              >
                Copiloto
              </button>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 space-y-5 px-4 py-5 sm:px-6">
          <KpiBar
            total={conteos.todas}
            preseleccionadas={conteos.pre}
            misVotos={misVotos.size}
            totalVotos={totalVotos}
            totalVotantes={totalVotantes}
            topProducto={topVertical(stats, VERTICAL_PRODUCTO)}
            topInterna={topVertical(stats, VERTICAL_INTERNA)}
          />

          <div className="flex border border-black" role="tablist" aria-label="Vista">
            {(
              [
                ["votar", "Votar propuestas"],
                ["ranking", "Ranking y exportación"],
              ] as const
            ).map(([id, etiqueta]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={vista === id}
                onClick={() => setVista(id)}
                className={`flex-1 cursor-pointer px-4 py-3 font-mono text-sm transition-colors ${vista === id ? "bg-lima font-semibold text-black" : "bg-white text-black hover:bg-lima-tint"} ${id === "votar" ? "border-r border-black" : ""}`}
              >
                {etiqueta}
              </button>
            ))}
          </div>

          {vista === "ranking" ? (
            <RankingView stats={stats} votos={votos} sync={sync} />
          ) : (
            <>
              <div className="space-y-3">
                <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtros">
                  {tabs.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      role="tab"
                      aria-selected={filtro === t.id}
                      onClick={() => setFiltro(t.id)}
                      className="chip"
                    >
                      {t.etiqueta} ({t.n})
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <label htmlFor="buscador" className="sr-only">
                    Buscar por palabra clave, tema o autor
                  </label>
                  <input
                    id="buscador"
                    type="search"
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                    placeholder="Buscar por palabra clave, tema o autor"
                    className="field min-w-64 flex-1"
                  />
                  <label className="flex items-center gap-2 font-mono text-xs text-black">
                    <input
                      type="checkbox"
                      checked={soloPendientes}
                      onChange={(e) => setSoloPendientes(e.target.checked)}
                      disabled={!votante}
                      className="h-4 w-4 accent-black"
                    />
                    Solo las que me faltan por votar
                  </label>
                  <span className="font-mono text-xs text-muted">
                    {visibles.length} {visibles.length === 1 ? "propuesta" : "propuestas"}
                  </span>
                </div>
              </div>

              {visibles.length === 0 ? (
                <p className="border border-dashed border-black bg-bg2 p-8 text-center text-text">
                  No hay propuestas con estos filtros.
                </p>
              ) : (
                <div className="grid gap-4 lg:grid-cols-2">
                  {visibles.map((s) => (
                    <VoteCard
                      key={s.propuesta.id}
                      stats={s}
                      votante={votante}
                      miVoto={misVotos.get(s.propuesta.id)}
                    />
                  ))}
                </div>
              )}
            </>
          )}
        </main>
      </div>

      <div
        className={`fixed inset-0 z-40 bg-black/50 xl:hidden ${agenteAbierto ? "block" : "hidden"}`}
        onClick={() => setAgenteAbierto(false)}
        aria-hidden
      />
      <div
        className={`fixed inset-y-0 right-0 z-50 w-full max-w-md xl:sticky xl:top-0 xl:z-auto xl:block xl:h-dvh xl:w-[26rem] xl:max-w-none xl:shrink-0 xl:self-start ${agenteAbierto ? "block" : "hidden"}`}
      >
        <AgentPanel votos={votos} votante={votante} onCerrar={() => setAgenteAbierto(false)} />
      </div>
      <Onboarding abiertaManual={guiaManual} onCerrarManual={() => setGuiaManual(false)} />
    </div>
  );
}
