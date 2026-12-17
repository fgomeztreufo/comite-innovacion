"use client";

import Script from "next/script";
import { useRef, useState } from "react";

interface GoogleId {
  initialize(config: {
    client_id: string;
    callback: (respuesta: { credential?: string }) => void;
    ux_mode?: "popup";
  }): void;
  renderButton(
    el: HTMLElement,
    opciones: {
      type?: "standard";
      theme?: "outline" | "filled_black";
      size?: "large";
      text?: "signin_with";
      shape?: "rectangular";
      locale?: string;
      width?: number;
    },
  ): void;
}
declare global {
  interface Window {
    google?: { accounts: { id: GoogleId } };
  }
}

type Props =
  | { modo: "anonimo"; clientId: string; dominios: string[] }
  | { modo: "sin-configurar" };

function Marco({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-bg2 px-4 py-10">
      <div className="card w-full max-w-md">
        <div className="border-b border-black bg-white px-6 py-5">
          {/* Logo oficial SOHO: no se estira ni se recolorea. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/soho-logo.svg" alt="SOHO, Business first, AI Driven." className="h-8 w-auto" />
        </div>
        <div className="px-6 py-6">{children}</div>
      </div>
    </main>
  );
}

export default function LoginScreen(props: Props) {
  const contenedor = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [verificando, setVerificando] = useState(false);

  if (props.modo === "sin-configurar") {
    return (
      <Marco>
        <p className="slabel">Acceso restringido</p>
        <h1 className="titulo-soho mt-2 text-3xl">
          Acceso <em>no configurado</em>
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-text">
          Este portal todavía no tiene configurado el inicio de sesión con Google, así que nadie
          puede entrar. Avisa a quien administra el portal.
        </p>
      </Marco>
    );
  }

  const { clientId, dominios } = props;

  async function recibirCredencial(credential?: string) {
    if (!credential) {
      setError("Google no devolvió una credencial. Inténtalo de nuevo.");
      return;
    }
    setError(null);
    setVerificando(true);
    try {
      const res = await fetch("/api/auth/google", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ credential }),
      });
      if (res.ok) {
        window.location.reload();
        return;
      }
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      setError(data.error ?? `No se pudo iniciar sesión (error ${res.status})`);
    } catch {
      setError("No se pudo contactar el servidor. Revisa tu conexión.");
    } finally {
      setVerificando(false);
    }
  }

  function iniciarGoogle() {
    const gid = window.google?.accounts.id;
    if (!gid || !contenedor.current) return;
    gid.initialize({
      client_id: clientId,
      callback: (r) => void recibirCredencial(r.credential),
      ux_mode: "popup",
    });
    contenedor.current.innerHTML = "";
    gid.renderButton(contenedor.current, {
      type: "standard",
      theme: "outline",
      size: "large",
      text: "signin_with",
      shape: "rectangular",
      locale: "es",
      width: 320,
    });
  }

  return (
    <Marco>
      <Script src="https://accounts.google.com/gsi/client" strategy="afterInteractive" onReady={iniciarGoogle} />
      <p className="slabel">Assessment IA 2027</p>
      <h1 className="titulo-soho mt-2 text-3xl">
        Comité de Innovación <em>Votación y Priorización</em>
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-text">
        Entra con tu cuenta de Google de SOHO para ver las propuestas y votar. Sólo pueden entrar
        cuentas {dominios.map((d) => `@${d}`).join(" o ")}.
      </p>
      <div className="mt-6 min-h-11" ref={contenedor} aria-live="polite" />
      {verificando && <p className="mt-3 font-mono text-xs text-muted">Verificando tu cuenta…</p>}
      {error && (
        <p role="alert" className="mt-4 border border-black bg-pink px-3 py-2 text-sm font-semibold text-black">
          {error}
        </p>
      )}
    </Marco>
  );
}
