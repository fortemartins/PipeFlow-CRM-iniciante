import { formatCurrency } from "@/lib/deals";
import { PIPELINE_STAGES } from "@/lib/types";

type KanbanSummaryProps = {
  openCount: number;
  openValue: number;
  /** Valor em aberto por etapa, na ordem de PIPELINE_STAGES. */
  openValueByStage: number[];
};

const labelClass =
  "text-muted-foreground font-mono text-[0.6875rem] font-medium tracking-[0.15em] uppercase";
const valueClass =
  "font-heading mt-2 text-[1.75rem] leading-none font-bold tracking-[-0.03em] tabular-nums";

/** Resumo do pipeline: métricas em grade, separadas por borda vertical (sem cards soltos). */
export function KanbanSummary({ openCount, openValue, openValueByStage }: KanbanSummaryProps) {
  return (
    <div className="kanban-fade-up bg-card border-border-subtle divide-border-subtle grid grid-cols-2 divide-x rounded-xl border sm:flex">
      <div className="px-5 py-4">
        <p className={labelClass}>Negócios abertos</p>
        <p className={valueClass}>{openCount}</p>
      </div>
      <div className="px-5 py-4">
        <p className={labelClass}>Valor em aberto</p>
        <p className={valueClass}>{formatCurrency(openValue)}</p>
      </div>
      {openValue > 0 ? (
        <div className="hidden min-w-48 flex-1 px-5 py-4 sm:block" aria-hidden="true">
          <p className={labelClass}>Distribuição por etapa</p>
          <div className="mt-4 flex h-1.5 gap-px overflow-hidden">
            {PIPELINE_STAGES.map((stage, index) =>
              openValueByStage[index] > 0 ? (
                <span
                  key={stage.id}
                  title={`${stage.label}: ${formatCurrency(openValueByStage[index])}`}
                  className={stage.colorClass}
                  style={{ flexGrow: openValueByStage[index], flexBasis: 0 }}
                />
              ) : null,
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
