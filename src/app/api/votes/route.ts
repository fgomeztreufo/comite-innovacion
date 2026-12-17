import { connection } from "next/server";
import { autorizarApi } from "@/lib/auth";
import { normalizarVotante } from "@/lib/ranking";
import { claveVoto, validarVoto } from "@/lib/votes";
import type { VotoRegistro } from "@/lib/types";

/**
 * Almacén compartido opcional para que todo el comité vea el mismo ranking.
 * Usa Redis por REST (Upstash, o Vercel KV / Upstash desde el Marketplace). Variables:
 *   UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN   (o KV_REST_API_URL + KV_REST_API_TOKEN)
 *   COMITE_ADMIN_CODE  (opcional) código para resetear los votos compartidos
 * Sin estas variables, GET responde { compartido: false } y la app trabaja en modo local.
 */
const HASH = "soho:comite:votos:v1";
const MAX_VOTOS = 3000;

function config(): { url: string; token: string } | null {
  const url = process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN;
  if (!url || !token) return null;
  try {
    const u = new URL(url);
    const local = u.hostname === "localhost" || u.hostname === "127.0.0.1";
    if (u.protocol !== "https:" && !local) return null;
  } catch {
    return null;
  }
  return { url: url.replace(/\/$/, ""), token };
}

async function redis(cfg: { url: string; token: string }, comando: Array<string | number>) {
  const res = await fetch(cfg.url, {
    method: "POST",
    headers: { Authorization: `Bearer ${cfg.token}`, "Content-Type": "application/json" },
    body: JSON.stringify(comando),
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Redis ${res.status}`);
  const data = (await res.json()) as { result?: unknown; error?: string };
  if (data.error) throw new Error(data.error);
  return data.result;
}

async function leerRemotos(cfg: { url: string; token: string }): Promise<VotoRegistro[]> {
  const plano = (await redis(cfg, ["HGETALL", HASH])) as string[] | null;
  const votos: VotoRegistro[] = [];
  if (!Array.isArray(plano)) return votos;
  for (let i = 1; i < plano.length; i += 2) {
    try {
      const v = validarVoto(JSON.parse(plano[i]));
      if (v) votos.push(v);
    } catch {
      // entrada corrupta: se ignora
    }
  }
  return votos;
}

export async function GET() {
  await connection();
  const auth = await autorizarApi();
  if (auth instanceof Response) return auth;
  const cfg = config();
  if (!cfg) return Response.json({ compartido: false });
  try {
    return Response.json({ compartido: true, votos: await leerRemotos(cfg) });
  } catch (err) {
    console.error("[api/votes] GET falló:", err);
    return Response.json({ compartido: true, error: "No se pudo leer el almacén" }, { status: 502 });
  }
}

export async function POST(request: Request) {
  const auth = await autorizarApi();
  if (auth instanceof Response) return auth;
  const cfg = config();
  if (!cfg) return Response.json({ compartido: false }, { status: 501 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "JSON inválido" }, { status: 400 });
  }
  const lista = (body as { votos?: unknown })?.votos;
  if (!Array.isArray(lista)) {
    return Response.json({ error: "Se espera { votos: [...] }" }, { status: 400 });
  }
  const miNombre = auth.usuario ? normalizarVotante(auth.usuario.nombre) : null;
  const entrantes = lista
    .slice(0, MAX_VOTOS)
    .map(validarVoto)
    .filter((v): v is VotoRegistro => v !== null)
    // Con sesión, cada persona sólo puede guardar sus propios votos.
    .filter((v) => miNombre === null || normalizarVotante(v.votante) === miNombre);

  try {
    // Gana el voto más reciente por votante y propuesta.
    const actuales = new Map(
      (await leerRemotos(cfg)).map((v) => [claveVoto(v.votante, v.propuestaId), v]),
    );
    const args: string[] = [];
    for (const v of entrantes) {
      const k = claveVoto(v.votante, v.propuestaId);
      const previo = actuales.get(k);
      if (!previo || Date.parse(v.timestamp) >= Date.parse(previo.timestamp)) {
        args.push(k, JSON.stringify(v));
      }
    }
    if (args.length) await redis(cfg, ["HSET", HASH, ...args]);
    return Response.json({ ok: true, guardados: args.length / 2 });
  } catch (err) {
    console.error("[api/votes] POST falló:", err);
    return Response.json({ error: "No se pudo escribir en el almacén" }, { status: 502 });
  }
}

/** Borra todos los votos compartidos. Exige COMITE_ADMIN_CODE configurado y enviado. */
export async function DELETE(request: Request) {
  const auth = await autorizarApi();
  if (auth instanceof Response) return auth;
  const cfg = config();
  if (!cfg) return Response.json({ compartido: false }, { status: 501 });
  const admin = process.env.COMITE_ADMIN_CODE;
  if (!admin) {
    return Response.json(
      { error: "Configura COMITE_ADMIN_CODE en el servidor para poder resetear votos compartidos" },
      { status: 403 },
    );
  }
  let codigo = "";
  try {
    const b = (await request.json()) as { codigo?: unknown };
    codigo = typeof b.codigo === "string" ? b.codigo : "";
  } catch {
    // sin cuerpo
  }
  if (codigo !== admin) {
    return Response.json({ error: "Código incorrecto" }, { status: 403 });
  }
  try {
    await redis(cfg, ["DEL", HASH]);
    return Response.json({ ok: true });
  } catch (err) {
    console.error("[api/votes] DELETE falló:", err);
    return Response.json({ error: "No se pudo borrar" }, { status: 502 });
  }
}
