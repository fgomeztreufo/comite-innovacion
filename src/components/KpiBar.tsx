import type { PropuestaStats } from "@/lib/ranking";
import { formatoNumero, parseAutor } from "@/lib/text";
import { MIN_COMITE } from "@/lib/types";

interface Props {
  total: number;
  preseleccionadas: number;
  misVotos: number;
  totalVotos: number;
  totalVotantes: number;
  topProducto: PropuestaStats | null;
  topInterna: PropuestaStats | null;
}

// KPIs en grilla con marco de 1px compartido (.hero-stats / .hstat del Design System).
function Kpi({
  etiqueta,
  valor,
  children,
}: {
  etiqueta: string;
  valor: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <div className="border-b border-r border-black bg-white p-4">
      <p className="font-mono text-xs text-muted">{etiqueta}</p>
      <div className="mt-1 text-4xl font-bold leading-none tracking-tight text-black">{valor}</div>
      {children && <div className="mt-2 text-xs text-text">{children}</div>}
    </div>
  );
}

function TopKpi({ etiqueta, s }: { etiqueta: string; s: PropuestaStats | null }) {
  return (
    <Kpi
      etiqueta={etiqueta}
      valor={
        s ? (
          <span className="text-xl leading-tight">
            ID {s.propuesta.id} · {formatoNumero(s.promedio, 1, true)}
          </span>
        ) : (
          <span className="text-xl text-muted">Sin votos</span>
        )
      }
    >
      {s ? (
        <span className="line-clamp-2" title={s.propuesta.titulo}>
          {s.propuesta.titulo} ({parseAutor(s.propuesta.autor).nombre}, {s.n}{" "}
          {s.n === 1 ? "voto" : "votos"})
        </span>
      ) : (
        "Vota para ver el líder"
      )}
    </Kpi>
  );
}

export default function KpiBar(p: Props) {
  return (
    <section
      aria-label="Indicadores"
      className="grid grid-cols-2 border-l border-t border-black lg:grid-cols-5"
    >
      <Kpi etiqueta="Propuestas" valor={p.total}>
        2 verticales estratégicas
      </Kpi>
      <Kpi etiqueta="Preseleccionadas" valor={p.preseleccionadas}>
        <span className="tag !whitespace-normal !bg-lima">CMS Multivertical · entrada tardía</span>
      </Kpi>
      <Kpi
        etiqueta="Votos tuyos / comité"
        valor={
          <>
            {p.misVotos}
            <span className="font-light text-muted"> / </span>
            {p.totalVotos}
          </>
        }
      >
        <span className="font-semibold">
          {p.totalVotantes} de {MIN_COMITE}+ integrantes han votado
          {p.totalVotantes >= MIN_COMITE ? "" : " (preliminar)"}
        </span>
      </Kpi>
      <TopKpi etiqueta="Top Producto" s={p.topProducto} />
      <TopKpi etiqueta="Top Aceleración Interna" s={p.topInterna} />
    </section>
  );
}
