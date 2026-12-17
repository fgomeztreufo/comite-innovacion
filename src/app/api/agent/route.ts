import { connection } from "next/server";
import { PROPUESTAS } from "@/data/propuestas";
import { autorizarApi } from "@/lib/auth";
import { construirPromptSistema, responder, type AgentContext } from "@/lib/agent";
import { limpiarVotante, validarVoto } from "@/lib/votes";
import type { VotoRegistro } from "@/lib/types";

type Proveedor = "openai" | "gemini" | "local";

const MAX_MENSAJE = 1500;
const MAX_HISTORIAL = 6;
const MAX_VOTOS = 3000;
const TIMEOUT_MS = 20_000;
const MODELO_OK = /^[A-Za-z0-9._-]{1,80}$/;

function proveedorConfigurado(): Proveedor {
  if (process.env.OPENAI_API_KEY) return "openai";
  if (process.env.GEMINI_API_KEY) return "gemini";
  return "local";
}

/** Informa qué motor está activo, sin exponer ninguna clave. */
export async function GET() {
  await connection();
  const auth = await autorizarApi();
  if (auth instanceof Response) return auth;
  return Response.json({ motor: proveedorConfigurado() });
}

interface Mensaje {
  role: "user" | "assistant";
  text: string;
}

async function consultarOpenAI(system: string, historial: Mensaje[], pregunta: string) {
  const model = MODELO_OK.test(process.env.OPENAI_MODEL ?? "")
    ? (process.env.OPENAI_MODEL as string)
    : "gpt-4o-mini";
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.3,
      max_tokens: 900,
      messages: [
        { role: "system", content: system },
        ...historial.map((m) => ({ role: m.role, content: m.text })),
        { role: "user", content: pregunta },
      ],
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`OpenAI ${res.status}`);
  const data = (await res.json()) as { choices?: Array<{ message?: { content?: string } }> };
  const texto = data.choices?.[0]?.message?.content?.trim();
  if (!texto) throw new Error("Respuesta vacía");
  return texto;
}

async function consultarGemini(system: string, historial: Mensaje[], pregunta: string) {
  const model = MODELO_OK.test(process.env.GEMINI_MODEL ?? "")
    ? (process.env.GEMINI_MODEL as string)
    : "gemini-2.0-flash";
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": process.env.GEMINI_API_KEY as string,
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system }] },
        contents: [
          ...historial.map((m) => ({
            role: m.role === "user" ? "user" : "model",
            parts: [{ text: m.text }],
          })),
          { role: "user", parts: [{ text: pregunta }] },
        ],
        generationConfig: { temperature: 0.3, maxOutputTokens: 900 },
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    },
  );
  if (!res.ok) throw new Error(`Gemini ${res.status}`);
  const data = (await res.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  const texto = data.candidates?.[0]?.content?.parts
    ?.map((p) => p.text ?? "")
    .join("")
    .trim();
  if (!texto) throw new Error("Respuesta vacía");
  return texto;
}

function leerHistorial(raw: unknown): Mensaje[] {
  if (!Array.isArray(raw)) return [];
  const out: Mensaje[] = [];
  for (const m of raw.slice(-MAX_HISTORIAL)) {
    if (!m || typeof m !== "object") continue;
    const { role, text } = m as { role?: unknown; text?: unknown };
    if ((role === "user" || role === "assistant") && typeof text === "string") {
      out.push({ role, text: text.slice(0, 2000) });
    }
  }
  return out;
}

export async function POST(request: Request) {
  const auth = await autorizarApi();
  if (auth instanceof Response) return auth;
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "JSON inválido" }, { status: 400 });
  }
  const b = (body ?? {}) as Record<string, unknown>;
  const mensaje = typeof b.message === "string" ? b.message.trim() : "";
  if (!mensaje || mensaje.length > MAX_MENSAJE) {
    return Response.json(
      { error: `El mensaje debe tener entre 1 y ${MAX_MENSAJE} caracteres` },
      { status: 400 },
    );
  }

  const votos: VotoRegistro[] = Array.isArray(b.votos)
    ? b.votos
        .slice(0, MAX_VOTOS)
        .map(validarVoto)
        .filter((v): v is VotoRegistro => v !== null)
    : [];
  const ctx: AgentContext = {
    propuestas: PROPUESTAS,
    votos,
    votante: auth.usuario
      ? limpiarVotante(auth.usuario.nombre)
      : typeof b.votante === "string"
        ? limpiarVotante(b.votante)
        : undefined,
  };

  const proveedor = proveedorConfigurado();
  if (proveedor !== "local") {
    try {
      const system = construirPromptSistema(ctx);
      const historial = leerHistorial(b.historial);
      const reply =
        proveedor === "openai"
          ? await consultarOpenAI(system, historial, mensaje)
          : await consultarGemini(system, historial, mensaje);
      return Response.json({ reply, source: proveedor });
    } catch (err) {
      // Cualquier falla del proveedor cae al motor local, sin exponer detalles al cliente.
      console.error("[api/agent] proveedor falló, usando motor local:", err);
    }
  }
  return Response.json({ reply: responder(mensaje, ctx), source: "local" });
}
