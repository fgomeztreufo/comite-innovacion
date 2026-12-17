import "server-only";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { createRemoteJWKSet, jwtVerify, SignJWT } from "jose";

/**
 * Acceso con Google restringido a dominios de SOHO.
 *
 * Variables de entorno (todas obligatorias en producción):
 *   GOOGLE_CLIENT_ID       ID de cliente OAuth (tipo "Aplicación web") de Google Cloud.
 *   AUTH_SECRET            Secreto de al menos 32 caracteres para firmar la sesión.
 *   ALLOWED_EMAIL_DOMAINS  Dominios permitidos separados por coma, por ejemplo "soho.cl".
 *   AUTH_REQUIRE_HD        Opcional. "false" acepta cuentas sin dominio de Google Workspace (hd).
 *
 * Sin configuración completa, producción rechaza todo acceso (falla cerrada). Sólo con
 * `next dev` la app queda abierta para poder probar en local.
 */

export const COOKIE_SESION = "soho_session";
const DURACION_SESION_S = 60 * 60 * 24 * 7;
const EMISOR_SESION = "soho-comite";
const EMISORES_GOOGLE = ["https://accounts.google.com", "accounts.google.com"];
const JWKS_GOOGLE = createRemoteJWKSet(new URL("https://www.googleapis.com/oauth2/v3/certs"));
const DOMINIO_VALIDO = /^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/;

export interface Usuario {
  email: string;
  nombre: string;
}

export interface ConfigAuth {
  clientId: string;
  secreto: Uint8Array;
  dominios: string[];
  exigirHd: boolean;
}

export function configAuth(): ConfigAuth | null {
  const clientId = process.env.GOOGLE_CLIENT_ID?.trim();
  const secreto = process.env.AUTH_SECRET ?? "";
  const dominios = (process.env.ALLOWED_EMAIL_DOMAINS ?? "")
    .split(",")
    .map((d) => d.trim().toLowerCase().replace(/^@/, ""))
    .filter((d) => DOMINIO_VALIDO.test(d));
  if (!clientId || secreto.length < 32 || dominios.length === 0) return null;
  return {
    clientId,
    secreto: new TextEncoder().encode(secreto),
    dominios,
    exigirHd: process.env.AUTH_REQUIRE_HD?.trim().toLowerCase() !== "false",
  };
}

function dominioDe(email: string): string {
  return email.slice(email.lastIndexOf("@") + 1).toLowerCase();
}

export type Acceso =
  | { tipo: "abierto" } // sólo `next dev` sin configurar
  | { tipo: "sin-configurar" }
  | { tipo: "anonimo"; clientId: string; dominios: string[] }
  | { tipo: "usuario"; usuario: Usuario };

/** Resuelve quién está mirando la página, a partir de la cookie de sesión. */
export async function resolverAcceso(): Promise<Acceso> {
  // Sin esto, Next prerenderiza el resultado en el build y fija la configuración de ese momento.
  await connection();
  const cfg = configAuth();
  if (!cfg) {
    return process.env.NODE_ENV === "development" ? { tipo: "abierto" } : { tipo: "sin-configurar" };
  }
  const usuario = await leerSesion(cfg);
  if (usuario) return { tipo: "usuario", usuario };
  return { tipo: "anonimo", clientId: cfg.clientId, dominios: cfg.dominios };
}

async function leerSesion(cfg: ConfigAuth): Promise<Usuario | null> {
  const token = (await cookies()).get(COOKIE_SESION)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, cfg.secreto, {
      algorithms: ["HS256"],
      issuer: EMISOR_SESION,
    });
    const email = typeof payload.email === "string" ? payload.email.toLowerCase() : "";
    const nombre = typeof payload.name === "string" ? payload.name : "";
    // Si cambió la lista de dominios permitidos, la sesión antigua deja de valer.
    if (!email || !cfg.dominios.includes(dominioDe(email))) return null;
    return { email, nombre: nombre || email.split("@")[0] };
  } catch {
    return null;
  }
}

/**
 * Protege un Route Handler. Devuelve el usuario (o null en modo abierto de desarrollo)
 * o una Response de error que el handler debe devolver tal cual.
 */
export async function autorizarApi(): Promise<{ usuario: Usuario | null } | Response> {
  const acceso = await resolverAcceso();
  if (acceso.tipo === "usuario") return { usuario: acceso.usuario };
  if (acceso.tipo === "abierto") return { usuario: null };
  if (acceso.tipo === "sin-configurar") {
    return Response.json({ error: "El acceso no está configurado" }, { status: 503 });
  }
  return Response.json({ error: "Inicia sesión con tu cuenta de SOHO" }, { status: 401 });
}

export type ResultadoLogin =
  | { ok: true; usuario: Usuario }
  | { ok: false; estado: 400 | 401 | 403 | 503; error: string };

/** Verifica un ID token de Google y crea la cookie de sesión si el correo es de un dominio permitido. */
export async function iniciarSesionConGoogle(credencial: unknown): Promise<ResultadoLogin> {
  const cfg = configAuth();
  if (!cfg) return { ok: false, estado: 503, error: "El acceso no está configurado" };
  if (typeof credencial !== "string" || credencial.length < 20 || credencial.length > 4096) {
    return { ok: false, estado: 400, error: "Credencial inválida" };
  }
  let payload;
  try {
    ({ payload } = await jwtVerify(credencial, JWKS_GOOGLE, {
      issuer: EMISORES_GOOGLE,
      audience: cfg.clientId,
    }));
  } catch {
    return { ok: false, estado: 401, error: "No se pudo verificar tu cuenta de Google" };
  }
  const email = typeof payload.email === "string" ? payload.email.toLowerCase() : "";
  if (!email || payload.email_verified !== true) {
    return { ok: false, estado: 401, error: "Tu correo de Google no está verificado" };
  }
  const dominio = dominioDe(email);
  const hd = typeof payload.hd === "string" ? payload.hd.toLowerCase() : null;
  // El dominio se compara exacto (no "termina en"), y el hd confirma que es una cuenta del Workspace.
  const permitido = cfg.dominios.includes(dominio) && (!cfg.exigirHd || hd === dominio);
  if (!permitido) {
    return {
      ok: false,
      estado: 403,
      error: `Sólo pueden entrar cuentas de ${cfg.dominios.map((d) => `@${d}`).join(" o ")}`,
    };
  }
  const nombre =
    (typeof payload.name === "string" && payload.name.trim().slice(0, 80)) || email.split("@")[0];
  const sesion = await new SignJWT({ email, name: nombre })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuer(EMISOR_SESION)
    .setSubject(email)
    .setIssuedAt()
    .setExpirationTime(`${DURACION_SESION_S}s`)
    .sign(cfg.secreto);
  (await cookies()).set(COOKIE_SESION, sesion, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: DURACION_SESION_S,
  });
  return { ok: true, usuario: { email, nombre } };
}

export async function cerrarSesion() {
  (await cookies()).delete(COOKIE_SESION);
}
