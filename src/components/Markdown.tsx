import type { ReactNode } from "react";

/** Renderiza el subconjunto de Markdown que produce el copiloto, sin HTML crudo. */
function inline(texto: string, clave: string): ReactNode[] {
  const partes = texto.split(/(\*\*[^*]+\*\*)/g);
  return partes.map((p, i) =>
    p.startsWith("**") && p.endsWith("**") && p.length > 4 ? (
      <strong key={`${clave}-${i}`} className="font-semibold text-slate-900">
        {p.slice(2, -2)}
      </strong>
    ) : (
      <span key={`${clave}-${i}`}>{p}</span>
    ),
  );
}

type Bloque =
  | { tipo: "h2" | "h3" | "p" | "em"; texto: string }
  | { tipo: "ul" | "ol"; items: Array<{ texto: string; nivel: number }> };

function parsear(md: string): Bloque[] {
  const bloques: Bloque[] = [];
  for (const crudo of md.split("\n")) {
    if (!crudo.trim()) continue;
    const linea = crudo.replace(/\s+$/, "");
    let m: RegExpMatchArray | null;
    if ((m = linea.match(/^###\s+(.*)$/))) bloques.push({ tipo: "h3", texto: m[1] });
    else if ((m = linea.match(/^##\s+(.*)$/))) bloques.push({ tipo: "h2", texto: m[1] });
    else if ((m = linea.match(/^(\s*)-\s+(.*)$/))) {
      const ultimo = bloques[bloques.length - 1];
      const item = { texto: m[2], nivel: Math.min(2, Math.floor(m[1].length / 2)) };
      if (ultimo?.tipo === "ul") ultimo.items.push(item);
      else bloques.push({ tipo: "ul", items: [item] });
    } else if ((m = linea.match(/^(\s*)\d+\.\s+(.*)$/))) {
      const ultimo = bloques[bloques.length - 1];
      const item = { texto: m[2], nivel: 0 };
      if (ultimo?.tipo === "ol") ultimo.items.push(item);
      else bloques.push({ tipo: "ol", items: [item] });
    } else if ((m = linea.match(/^_(.*)_$/))) bloques.push({ tipo: "em", texto: m[1] });
    else bloques.push({ tipo: "p", texto: linea });
  }
  return bloques;
}

export default function Markdown({ texto }: { texto: string }) {
  const bloques = parsear(texto);
  return (
    <div className="space-y-2 text-sm leading-relaxed text-slate-700">
      {bloques.map((b, i) => {
        const k = `b${i}`;
        switch (b.tipo) {
          case "h2":
            return (
              <h3 key={k} className="pt-1 text-base font-bold text-slate-900">
                {inline(b.texto, k)}
              </h3>
            );
          case "h3":
            return (
              <h4 key={k} className="pt-1 text-sm font-bold text-indigo-900">
                {inline(b.texto, k)}
              </h4>
            );
          case "em":
            return (
              <p key={k} className="rounded-md bg-amber-50 px-2 py-1 text-amber-900">
                {inline(b.texto, k)}
              </p>
            );
          case "p":
            return <p key={k}>{inline(b.texto, k)}</p>;
          case "ul":
            return (
              <ul key={k} className="space-y-1">
                {b.items.map((it, j) => (
                  <li
                    key={`${k}-${j}`}
                    className="relative pl-4 before:absolute before:left-0 before:top-2 before:h-1.5 before:w-1.5 before:rounded-full before:bg-slate-400"
                    style={{ marginLeft: it.nivel * 14 }}
                  >
                    {inline(it.texto, `${k}-${j}`)}
                  </li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={k} className="list-decimal space-y-1 pl-5">
                {b.items.map((it, j) => (
                  <li key={`${k}-${j}`}>{inline(it.texto, `${k}-${j}`)}</li>
                ))}
              </ol>
            );
        }
      })}
    </div>
  );
}
