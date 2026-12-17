"use client";

import { useSyncExternalStore } from "react";
import type { Prioridad, VotoRegistro } from "./types";
import { claveVoto, fusionarVotos, limpiarVotante, validarVoto } from "./votes";

const KEY_VOTOS = "soho-comite-votos-v1";
const KEY_VOTANTE = "soho-comite-votante-v1";

const VACIO_VOTOS: VotoRegistro[] = [];
const listeners = new Set<() => void>();

let rawVotos: string | null | undefined;
let cacheVotos: VotoRegistro[] = VACIO_VOTOS;
// Si localStorage falla al escribir (modo privado, cuota), los votos viven sólo en memoria.
let modoMemoria = false;

function emitir() {
  listeners.forEach((l) => l());
}

function suscribir(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === null || e.key === KEY_VOTOS || e.key === KEY_VOTANTE) cb();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

function leerVotos(): VotoRegistro[] {
  if (modoMemoria) return cacheVotos;
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(KEY_VOTOS);
  } catch {
    raw = null;
  }
  if (raw === rawVotos) return cacheVotos;
  rawVotos = raw;
  if (!raw) {
    cacheVotos = VACIO_VOTOS;
    return cacheVotos;
  }
  try {
    const data: unknown = JSON.parse(raw);
    const lista = Array.isArray(data) ? data : [];
    const limpios = lista.map(validarVoto).filter((v): v is VotoRegistro => v !== null);
    cacheVotos = limpios.length ? limpios : VACIO_VOTOS;
  } catch {
    cacheVotos = VACIO_VOTOS;
  }
  return cacheVotos;
}

function guardarVotos(votos: VotoRegistro[]) {
  try {
    window.localStorage.setItem(KEY_VOTOS, JSON.stringify(votos));
  } catch {
    modoMemoria = true;
    cacheVotos = votos;
  }
  emitir();
}

export function useVotos(): VotoRegistro[] {
  return useSyncExternalStore(suscribir, leerVotos, () => VACIO_VOTOS);
}

function leerVotante(): string {
  try {
    return window.localStorage.getItem(KEY_VOTANTE) ?? "";
  } catch {
    return "";
  }
}

export function useVotante(): string {
  return useSyncExternalStore(suscribir, leerVotante, () => "");
}

export function setVotante(nombre: string) {
  const limpio = limpiarVotante(nombre);
  try {
    if (limpio) window.localStorage.setItem(KEY_VOTANTE, limpio);
    else window.localStorage.removeItem(KEY_VOTANTE);
  } catch {
    // ignorar
  }
  emitir();
}

function nuevoId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return `v-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function guardarVoto(input: {
  propuestaId: string;
  votante: string;
  puntaje: number;
  prioridad: Prioridad;
  comentario: string;
}): VotoRegistro | null {
  const actuales = leerVotos();
  const existente = actuales.find(
    (v) => claveVoto(v.votante, v.propuestaId) === claveVoto(input.votante, input.propuestaId),
  );
  const candidato = validarVoto({
    ...input,
    id: existente?.id ?? nuevoId(),
    timestamp: new Date().toISOString(),
  });
  if (!candidato) return null;
  guardarVotos(fusionarVotos(actuales, [candidato]));
  void empujar([candidato]);
  return candidato;
}

export function importarVotos(nuevos: VotoRegistro[]): number {
  const actuales = leerVotos();
  const fusion = fusionarVotos(actuales, nuevos);
  guardarVotos(fusion);
  void empujar(nuevos);
  return fusion.length - actuales.length;
}

export function resetearVotos() {
  guardarVotos([]);
}

// ---------- Sincronización con el almacén compartido (opcional) ----------

export interface EstadoSync {
  modo: "desconocido" | "compartido" | "local";
  /** Hora local (HH:MM:SS) de la última sincronización correcta. */
  ultima: string | null;
  error: boolean;
}

const SYNC_INICIAL: EstadoSync = { modo: "desconocido", ultima: null, error: false };
let estadoSync: EstadoSync = SYNC_INICIAL;

function setSync(nuevo: EstadoSync) {
  if (
    nuevo.modo === estadoSync.modo &&
    nuevo.ultima === estadoSync.ultima &&
    nuevo.error === estadoSync.error
  ) {
    return;
  }
  estadoSync = nuevo;
  emitir();
}

export function useEstadoSync(): EstadoSync {
  return useSyncExternalStore(
    suscribir,
    () => estadoSync,
    () => SYNC_INICIAL,
  );
}

function firma(votos: VotoRegistro[]): string {
  return votos
    .map((v) => `${claveVoto(v.votante, v.propuestaId)}@${v.timestamp}`)
    .sort()
    .join("|");
}

async function empujar(votos: VotoRegistro[]): Promise<void> {
  if (estadoSync.modo === "local" || votos.length === 0) return;
  try {
    const res = await fetch("/api/votes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ votos }),
    });
    if (res.status === 501) setSync({ modo: "local", ultima: null, error: false });
  } catch {
    // Sin red: el próximo sondeo vuelve a enviar lo pendiente.
  }
}

let sincronizando = false;

/** Descarga los votos compartidos, los fusiona con los locales y sube lo que falte. */
export async function sincronizar(): Promise<void> {
  if (sincronizando) return;
  sincronizando = true;
  try {
    const res = await fetch("/api/votes", { cache: "no-store" });
    if (!res.ok) {
      setSync({ ...estadoSync, modo: estadoSync.modo, error: true });
      return;
    }
    const data = (await res.json()) as { compartido?: boolean; votos?: unknown[] };
    if (!data.compartido) {
      setSync({ modo: "local", ultima: null, error: false });
      return;
    }
    const remotos = (data.votos ?? [])
      .map(validarVoto)
      .filter((v): v is VotoRegistro => v !== null);
    const locales = leerVotos();
    const fusion = fusionarVotos(locales, remotos);
    if (firma(fusion) !== firma(locales)) guardarVotos(fusion);

    const claveRemota = new Map(remotos.map((v) => [claveVoto(v.votante, v.propuestaId), v]));
    const pendientes = fusion.filter((v) => {
      const r = claveRemota.get(claveVoto(v.votante, v.propuestaId));
      return !r || Date.parse(v.timestamp) > Date.parse(r.timestamp);
    });
    if (pendientes.length) {
      await fetch("/api/votes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ votos: pendientes }),
      });
    }
    setSync({ modo: "compartido", ultima: new Date().toLocaleTimeString("es-CL"), error: false });
  } catch {
    setSync({ ...estadoSync, error: true });
  } finally {
    sincronizando = false;
  }
}

/** Resetea los votos compartidos (exige código de administrador) y luego los locales. */
export async function resetearCompartido(codigo: string): Promise<{ ok: boolean; mensaje: string }> {
  try {
    const res = await fetch("/api/votes", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ codigo }),
    });
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    if (!res.ok) return { ok: false, mensaje: data.error ?? `Error ${res.status}` };
    guardarVotos([]);
    return { ok: true, mensaje: "Votos compartidos y locales borrados" };
  } catch {
    return { ok: false, mensaje: "No se pudo contactar el servidor" };
  }
}
