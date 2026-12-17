import { iniciarSesionConGoogle } from "@/lib/auth";

/** Recibe el ID token de Google (botón "Iniciar sesión con Google") y abre la sesión. */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "JSON inválido" }, { status: 400 });
  }
  const r = await iniciarSesionConGoogle((body as { credential?: unknown } | null)?.credential);
  if (!r.ok) return Response.json({ error: r.error }, { status: r.estado });
  return Response.json({ ok: true });
}
