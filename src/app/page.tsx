import { Suspense } from "react";
import ComiteApp from "@/components/ComiteApp";
import LoginScreen from "@/components/LoginScreen";
import { resolverAcceso } from "@/lib/auth";

export default function Home() {
  // La sesión se lee en cada solicitud, por eso va detrás de un Suspense (Cache Components).
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-bg2">
          <p className="slabel">Cargando</p>
        </main>
      }
    >
      <Contenido />
    </Suspense>
  );
}

async function Contenido() {
  const acceso = await resolverAcceso();
  switch (acceso.tipo) {
    case "usuario":
      return <ComiteApp usuario={acceso.usuario} />;
    case "abierto":
      // Sólo `next dev` sin configurar Google: se conserva el flujo con nombre manual.
      return <ComiteApp usuario={null} />;
    case "anonimo":
      return <LoginScreen modo="anonimo" clientId={acceso.clientId} dominios={acceso.dominios} />;
    case "sin-configurar":
      return <LoginScreen modo="sin-configurar" />;
  }
}
