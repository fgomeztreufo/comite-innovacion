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
    <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-600">{etiqueta}</p>
      <div className="mt-1 text-2xl font-bold text-slate-900">{valor}</div>
      {children && <div className="mt-1 text-xs text-slate-700">{children}</div>}
    </div>
  );
}

function TopKpi({ etiqueta, s }: { etiqueta: string; s: PropuestaStats | null }) {
  return (
    <Kpi
      etiqueta={etiqueta}
      valor={
        s ? (
          <span className="text-base leading-tight">
            ID {s.propuesta.id} · {formatoNumero(s.promedio, 1, true)}
          </span>
        ) : (
          <span className="text-base text-slate-600">Sin votos</span>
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
    <section aria-label="Indicadores" className="grid grid-cols-2 gap-3 lg:grid-cols-5">
      <Kpi etiqueta="Propuestas" valor={p.total}>
        2 verticales estratégicas
      </Kpi>
      <Kpi etiqueta="Preseleccionadas" valor={p.preseleccionadas}>
        <span className="inline-flex rounded-full bg-amber-400 px-2 py-0.5 font-semibold text-slate-900">
          CMS Multivertical · entrada tardía
        </span>
      </Kpi>
      <Kpi
        etiqueta="Votos tuyos / comité"
        valor={
          <>
            {p.misVotos}
            <span className="text-slate-500"> / </span>
            {p.totalVotos}
          </>
        }
      >
        <span
          className={`font-semibold ${p.totalVotantes >= MIN_COMITE ? "text-emerald-800" : "text-amber-800"}`}
        >
          {p.totalVotantes} de {MIN_COMITE}+ integrantes han votado
        </span>
      </Kpi>
      <TopKpi etiqueta="Top Producto" s={p.topProducto} />
      <TopKpi etiqueta="Top Aceleración Interna" s={p.topInterna} />
    </section>
  );
}
