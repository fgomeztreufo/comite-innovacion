import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Comité de Innovación SOHO · Votación y Priorización",
  description:
    "Portal del Comité de Innovación de SOHO: 37 propuestas, votación estructurada, ranking en vivo y copiloto agéntico.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
