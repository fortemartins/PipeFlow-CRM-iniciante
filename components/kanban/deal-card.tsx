"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Building2, CalendarDays, CircleAlert, Clock } from "lucide-react";
import type { ComponentProps, KeyboardEvent } from "react";

import { stageStyle } from "@/components/kanban/stage-style";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { formatCurrency, getDueState, type DueState } from "@/lib/deals";
import { formatDate, getInitials } from "@/lib/format";
import { getUserName } from "@/lib/mock/workspaces";
import type { Deal, Lead } from "@/lib/types";
import { cn } from "@/lib/utils";

const DUE_STYLES: Record<DueState, { className: string; icon: typeof Clock; label: string }> = {
  vencido: { className: "text-destructive font-medium", icon: CircleAlert, label: "Prazo vencido" },
  proximo: { className: "text-warning font-medium", icon: Clock, label: "Prazo próximo" },
  ok: { className: "text-muted-foreground", icon: CalendarDays, label: "Prazo" },
};

type DealCardContentProps = ComponentProps<"div"> & {
  deal: Deal;
  lead: Lead | undefined;
  /** Data de hoje (ISO) para calcular a situação do prazo. */
  today: string;
  /** Cartão flutuante exibido durante o arraste. */
  overlay?: boolean;
};

/** Aparência do card, sem comportamento de arrastar (também usada no DragOverlay). */
export function DealCardContent({
  deal,
  lead,
  today,
  overlay = false,
  className,
  ...props
}: DealCardContentProps) {
  const ownerName = getUserName(deal.ownerId);
  const due = DUE_STYLES[getDueState(deal, today)];
  const DueIcon = due.icon;

  return (
    <div
      style={stageStyle(deal.stage)}
      className={cn(
        "bg-card text-card-foreground border-border-subtle relative overflow-hidden rounded-lg border p-3",
        "transition-[border-color] duration-300 ease-out motion-reduce:transition-none",
        // Hover: borda de acento a 20% e barra de acento no topo.
        !overlay && "group-hover/card:border-primary-ink/20",
        // Arrastando: card a 70% de opacidade.
        overlay && "border-primary-ink/30 opacity-70 shadow-xl",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn(
          "bg-primary-ink absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 transition-transform duration-[400ms] ease-out motion-reduce:transition-none",
          overlay ? "scale-x-100" : "group-hover/card:scale-x-100",
        )}
      />

      <h3 className="line-clamp-2 text-sm leading-snug font-medium text-pretty">{deal.title}</h3>

      <p className="text-muted-foreground mt-1.5 flex min-w-0 items-center gap-1.5 text-xs">
        <Building2 className="size-3.5 shrink-0" aria-hidden="true" />
        <span className="truncate">
          {lead ? (
            <>
              <span className="text-foreground/85">{lead.name}</span> · {lead.company}
            </>
          ) : (
            "Lead removido"
          )}
        </span>
      </p>

      {/* Valor em mono, na cor da etapa. */}
      <p
        style={{ color: "var(--stage)" }}
        className="mt-3 font-mono text-base leading-none font-semibold tabular-nums"
      >
        {formatCurrency(deal.value)}
      </p>

      <div className="border-border-subtle mt-3 flex items-center justify-between gap-2 border-t pt-2.5">
        <p
          className={cn("flex items-center gap-1.5 font-mono text-xs tabular-nums", due.className)}
        >
          <DueIcon className="size-3.5 shrink-0" aria-hidden="true" />
          <span className="sr-only">{due.label}: </span>
          {formatDate(deal.dueDate)}
        </p>
        <Avatar size="sm" title={ownerName}>
          <AvatarFallback className="bg-primary/15 text-primary-ink text-[0.65rem] font-semibold">
            {getInitials(ownerName)}
          </AvatarFallback>
        </Avatar>
        <span className="sr-only">Responsável: {ownerName}</span>
      </div>
    </div>
  );
}

type DealCardProps = {
  deal: Deal;
  lead: Lead | undefined;
  today: string;
  onEdit: (deal: Deal) => void;
};

/** Card arrastável. Clique (ou Enter) abre a edição; Espaço pega o card pelo teclado. */
export function DealCard({ deal, lead, today, onEdit }: DealCardProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: deal.id,
    attributes: { roleDescription: "negócio arrastável" },
  });

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    listeners?.onKeyDown?.(event);
    // Durante o arraste, Enter solta o card; não deve abrir a edição junto.
    if (event.key === "Enter" && !isDragging && event.target === event.currentTarget) {
      onEdit(deal);
    }
  }

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      {...attributes}
      {...listeners}
      onKeyDown={handleKeyDown}
      onClick={() => onEdit(deal)}
      className={cn(
        "group/card focus-visible:ring-ring/60 cursor-grab touch-manipulation rounded-lg outline-none focus-visible:ring-3 active:cursor-grabbing",
        isDragging && "opacity-35",
      )}
    >
      <DealCardContent deal={deal} lead={lead} today={today} />
    </div>
  );
}
