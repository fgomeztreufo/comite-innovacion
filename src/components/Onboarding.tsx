"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ESCALA_PUNTAJE } from "@/lib/types";

/**
 * Guía de bienvenida, sólo informativa: no resalta ni exige hacer clic en la interfaz.
 * Se muestra automáticamente una vez por navegador (no hay login, así que el navegador
 * es la única identidad estable) y se puede volver a abrir desde el botón "Guía".
 */
const KEY_VISTO = "soho-comite-guia-v1";

const listeners = new Set<() => void>();
// Si localStorage no está disponible (modo privado), se recuerda sólo durante la sesión.
let vistoEnMemoria = false;

function suscribir(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === null || e.key === KEY_VISTO) cb();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

function leerVisto(): boolean {
  if (vistoEnMemoria) return true;
  try {
    return window.localStorage.getItem(KEY_VISTO) === "1";
  } catch {
    return false;
  }
}

function marcarVisto() {
  vistoEnMemoria = true;
  try {
    window.localStorage.setItem(KEY_VISTO, "1");
  } catch {
    // ignorar: queda en memoria
  }
  listeners.forEach((l) => l());
}

interface Paso {
  eyebrow: string;
  titulo: React.ReactNode;
  cuerpo: React.ReactNode;
}

const PASOS: Paso[] = [
  {
    eyebrow: "Bienvenida",
    titulo: (
      <>
        Qué vas a hacer <em>aquí</em>
      </>
    ),
    cuerpo: (
      <>
        <p>
          Este portal reúne las <strong>37 propuestas</strong> del Comité de Innovación. Tu tarea es
          leerlas y darles un puntaje para decidir cuáles avanzan.
        </p>
        <ul className="mt-3 space-y-2">
          <li>
            <span className="tag !bg-lima">Producto / Monetización</span> Soluciones que SOHO puede
            vender a clientes.
          </li>
          <li>
            <span className="tag">Aceleración Interna</span> Herramientas para que los equipos de
            SOHO trabajen mejor.
          </li>
        </ul>
      </>
    ),
  },
  {
    eyebrow: "Tu cuenta",
    titulo: (
      <>
        Ya estás <em>identificado</em>
      </>
    ),
    cuerpo: (
      <>
        <p>
          Entraste con tu cuenta de Google de SOHO. Arriba, junto a “Votando como”, aparece tu
          nombre: con él se guardan tus votos y se arma el ranking del comité.
        </p>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>No tienes que escribir tu nombre ni elegirlo: viene de tu cuenta.</li>
          <li>Tus votos quedan a tu nombre y nadie más puede votar por ti.</li>
          <li>Si usas un computador compartido, cierra la sesión con “Cerrar sesión” al terminar.</li>
        </ul>
      </>
    ),
  },
  {
    eyebrow: "Explorar",
    titulo: (
      <>
        Encuentra <em>las propuestas</em>
      </>
    ),
    cuerpo: (
      <>
        <p>Cada propuesta es una tarjeta con su autor, su impacto potencial y su enfoque.</p>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>
            Los filtros de arriba separan <strong>Preseleccionadas</strong> (la vista inicial),
            cada vertical y las que están sin seleccionar.
          </li>
          <li>El buscador encuentra por palabra clave, tema o autor.</li>
          <li>
            La casilla “Solo las que me faltan por votar” oculta lo que ya votaste, para no
            repetir.
          </li>
          <li>
            <strong>CMS Multivertical</strong> llegó fuera de tiempo y trae una ficha técnica
            propia.
          </li>
        </ul>
      </>
    ),
  },
  {
    eyebrow: "Votar",
    titulo: (
      <>
        Da tu puntaje <em>del 1 al 5</em>
      </>
    ),
    cuerpo: (
      <>
        <p>Cada tarjeta tiene cinco botones, de menor a mayor prioridad:</p>
        <div className="mt-3 grid grid-cols-5 gap-2" aria-hidden>
          {ESCALA_PUNTAJE.map((e) => (
            <div
              key={e.valor}
              className="flex min-h-14 flex-col items-center justify-center border border-black bg-white px-1 py-1.5 text-center"
            >
              <span className="text-xl font-bold leading-none">{e.valor}</span>
              <span className="mt-1 font-mono text-xs leading-tight">{e.etiqueta}</span>
            </div>
          ))}
        </div>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>Después puedes añadir una justificación breve y ajustar la prioridad, ambas opcionales.</li>
          <li>Se guarda con “Guardar voto”. Tienes un voto por propuesta.</li>
          <li>Puedes cambiarlo cuando quieras con “Actualizar voto”.</li>
        </ul>
      </>
    ),
  },
  {
    eyebrow: "Resultados",
    titulo: (
      <>
        Ranking <em>y copiloto</em>
      </>
    ),
    cuerpo: (
      <>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            La pestaña <strong>Ranking y exportación</strong> muestra el orden por promedio, el
            nivel de consenso y permite copiar los datos para Google Sheets.
          </li>
          <li>
            Mientras voten menos de 6 integrantes, el ranking aparece como preliminar.
          </li>
          <li>
            El <strong>copiloto</strong> (panel a la derecha, o el botón “Copiloto” en el celular)
            responde dudas sobre las propuestas, detecta ideas parecidas y resume la votación.
          </li>
          <li>
            El encabezado indica si los votos se comparten con el comité (“Comité sincronizado”) o
            sólo quedan en tu navegador.
          </li>
        </ul>
      </>
    ),
  },
];

const FOCOS =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function Onboarding({
  abiertaManual,
  onCerrarManual,
}: {
  abiertaManual: boolean;
  onCerrarManual: () => void;
}) {
  // En el servidor se asume "visto" para no pintar la guía antes de saber si ya la vio.
  const visto = useSyncExternalStore(suscribir, leerVisto, () => true);
  const abierta = !visto || abiertaManual;
  if (!abierta) return null;
  return <Dialogo onCerrar={() => {
    marcarVisto();
    onCerrarManual();
  }} />;
}

function Dialogo({ onCerrar }: { onCerrar: () => void }) {
  const [paso, setPaso] = useState(0);
  const caja = useRef<HTMLDivElement>(null);
  const cerrar = useRef(onCerrar);
  useEffect(() => {
    cerrar.current = onCerrar;
  });

  const ultimo = paso === PASOS.length - 1;
  const actual = PASOS[paso];

  // Foco al abrir, bloqueo de scroll de fondo, Escape para cerrar y foco atrapado en el diálogo.
  useEffect(() => {
    const previo = document.activeElement as HTMLElement | null;
    const overflowPrevio = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    caja.current?.focus();
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        cerrar.current();
        return;
      }
      if (e.key !== "Tab" || !caja.current) return;
      const focables = Array.from(caja.current.querySelectorAll<HTMLElement>(FOCOS));
      if (focables.length === 0) return;
      const primero = focables[0];
      const final = focables[focables.length - 1];
      const activo = document.activeElement;
      if (e.shiftKey && (activo === primero || activo === caja.current)) {
        e.preventDefault();
        final.focus();
      } else if (!e.shiftKey && activo === final) {
        e.preventDefault();
        primero.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflowPrevio;
      previo?.focus?.();
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/60 p-0 sm:items-center sm:p-6"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onCerrar();
      }}
    >
      <div
        ref={caja}
        role="dialog"
        aria-modal="true"
        aria-labelledby="guia-titulo"
        tabIndex={-1}
        className="card flex max-h-[92dvh] w-full max-w-xl flex-col outline-none"
      >
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-black bg-bg2 px-5 py-3">
          <p className="slabel">
            Guía rápida · paso {paso + 1} de {PASOS.length}
          </p>
          <button type="button" onClick={onCerrar} className="btn-o btn-sm">
            Cerrar guía
          </button>
        </div>

        <div className="flex shrink-0 gap-1 px-5 pt-4" aria-hidden>
          {PASOS.map((_, i) => (
            <span
              key={i}
              className={`h-1 flex-1 border border-black ${i <= paso ? "bg-lima" : "bg-white"}`}
            />
          ))}
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4">
          <p className="font-mono text-xs text-muted">{actual.eyebrow}</p>
          <h2 id="guia-titulo" className="titulo-soho mt-1 text-3xl">
            {actual.titulo}
          </h2>
          <div className="mt-4 text-sm leading-relaxed text-text">{actual.cuerpo}</div>
        </div>

        <div className="flex shrink-0 items-center justify-between gap-3 border-t border-black px-5 py-3">
          <button
            type="button"
            onClick={() => setPaso((p) => Math.max(0, p - 1))}
            disabled={paso === 0}
            className="btn-o"
          >
            Atrás
          </button>
          {ultimo ? (
            <button type="button" onClick={onCerrar} className="btn-g">
              Entendido, empezar
            </button>
          ) : (
            <button type="button" onClick={() => setPaso((p) => p + 1)} className="btn-g">
              Siguiente
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
