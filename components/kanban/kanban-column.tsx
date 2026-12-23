"use client";

import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { Plus } from "lucide-react";

import { DealCard } from "@/components/kanban/deal-card";
import { stageStyle } from "@/components/kanban/stage-style";
import { Button } from "@/components/ui/button";
import { formatCurrency, getStage, sumDealValues } from "@/lib/deals";
import type { Deal, DealStage, Lead } from "@/lib/types";
import { cn } from "@/lib/utils";

type KanbanColumnProps = {
  stage: DealStage;
  /** Negócios da coluna, já na ordem de exibição. */
  deals: Deal[];
  leadsById: Map<string, Lead>;
  today: string;
  /** Verdadeiro enquanto um card arrastado está sobre esta coluna. */
  receiving: boolean;
  onAddDeal: (stage: DealStage) => void;
  onEditDeal: (deal: Deal) => void;
};

export function KanbanColumn({
  stage,
  deals,
  leadsById,
  today,
  receiving,
  onAddDeal,
  onEditDeal,
}: KanbanColumnProps) {
  const { setNodeRef } = useDroppable({ id: stage });
  const { label, colorClass, index } = getStage(stage);
  const headingId = `coluna-${stage}`;

  return (
    <section
      aria-labelledby={headingId}
      style={stageStyle(stage, { "--column-index": index })}
      className={cn(
        "kanban-column-enter border-border-subtle flex h-full w-[85vw] shrink-0 snap-start flex-col overflow-hidden rounded-xl border sm:w-[19rem]",
        "transition-[background-color,border-color] duration-200 motion-reduce:transition-none",
        // Coluna que recebe o card arrastado: borda de acento.
        receiving && "border-primary-ink/60 bg-primary/[0.04]",
      )}
    >
      <header className="px-3 pt-3 pb-2">
        <div className="flex items-center gap-2">
          <span aria-hidden="true" className={cn("size-2 shrink-0 rounded-full", colorClass)} />
          <h2
            id={headingId}
            className="min-w-0 truncate font-mono text-[0.6875rem] font-medium tracking-[0.15em] uppercase"
          >
            {label}
          </h2>
          <span className="text-muted-foreground font-mono text-[0.6875rem] tabular-nums">
            <span className="sr-only">Negócios: </span>
            {deals.length}
          </span>
          <Button
            variant="ghost"
            size="icon-sm"
            className="text-muted-foreground ml-auto"
            aria-label={`Adicionar negócio em ${label}`}
            onClick={() => onAddDeal(stage)}
          >
            <Plus aria-hidden="true" />
          </Button>
        </div>
        <p className="mt-1.5 font-mono text-sm font-semibold tabular-nums">
          <span className="sr-only">Valor total: </span>
          {formatCurrency(sumDealValues(deals))}
        </p>
      </header>

      <SortableContext items={deals.map((deal) => deal.id)} strategy={verticalListSortingStrategy}>
        <div
          ref={setNodeRef}
          className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto overscroll-contain p-2 pt-1"
        >
          {deals.map((deal) => (
            <DealCard
              key={deal.id}
              deal={deal}
              lead={leadsById.get(deal.leadId)}
              today={today}
              onEdit={onEditDeal}
            />
          ))}
          {deals.length === 0 ? (
            <p className="text-muted-foreground flex flex-1 items-center justify-center rounded-lg border border-dashed px-4 py-8 text-center text-xs">
              Arraste um negócio para cá
            </p>
          ) : null}
        </div>
      </SortableContext>
    </section>
  );
}
