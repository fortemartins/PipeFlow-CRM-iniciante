"use client";

import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  getFirstCollision,
  closestCenter,
  pointerWithin,
  rectIntersection,
  useSensor,
  useSensors,
  type Announcements,
  type CollisionDetection,
  type DragEndEvent,
  type DragOverEvent,
  type DragStartEvent,
  type ScreenReaderInstructions,
} from "@dnd-kit/core";
import { arrayMove, sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { useState } from "react";
import { toast } from "sonner";

import { DealCardContent } from "@/components/kanban/deal-card";
import { useDeals } from "@/components/kanban/deals-provider";
import { KanbanColumn } from "@/components/kanban/kanban-column";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useToday } from "@/hooks/use-today";
import { getStage, groupDealsByStage } from "@/lib/deals";
import { PIPELINE_STAGES, type Deal, type DealStage, type Lead } from "@/lib/types";
import { cn } from "@/lib/utils";

/** Ids dos negócios em cada coluna. Durante o arraste, é a cópia local que reflete o movimento. */
type Columns = Record<DealStage, string[]>;

const STAGE_IDS = PIPELINE_STAGES.map((stage) => stage.id);

function isStageId(id: string | number): id is DealStage {
  return STAGE_IDS.includes(id as DealStage);
}

function toColumns(grouped: Record<DealStage, Deal[]>) {
  return Object.fromEntries(
    STAGE_IDS.map((stage) => [stage, grouped[stage].map((deal) => deal.id)]),
  ) as Columns;
}

function findColumn(id: string | number, columns: Columns) {
  if (isStageId(id)) return id;
  return STAGE_IDS.find((stage) => columns[stage].includes(id as string));
}

/** Mouse e caneta; o toque tem seu próprio sensor (com atraso) para não brigar com a rolagem. */
class MousePointerSensor extends PointerSensor {
  static activators: (typeof PointerSensor)["activators"] = [
    {
      eventName: "onPointerDown",
      handler: ({ nativeEvent: event }, { onActivation }) => {
        if (event.pointerType === "touch" || !event.isPrimary || event.button !== 0) return false;
        onActivation?.({ event });
        return true;
      },
    },
  ];
}

const screenReaderInstructions: ScreenReaderInstructions = {
  draggable:
    "Para mover o negócio, pressione a barra de espaço. Use as setas do teclado para escolher a etapa e a posição, e a barra de espaço de novo para soltar. Esc cancela. Enter abre a edição.",
};

type KanbanBoardProps = {
  /** Negócios do workspace ativo. */
  deals: Deal[];
  leads: Lead[];
  onAddDeal: (stage: DealStage) => void;
  onEditDeal: (deal: Deal) => void;
};

export function KanbanBoard({ deals, leads, onAddDeal, onEditDeal }: KanbanBoardProps) {
  const { moveDeal } = useDeals();
  const today = useToday();
  const reducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string | null>(null);
  // Só existe durante o arraste; fora dele, as colunas vêm direto dos negócios.
  const [dragColumns, setDragColumns] = useState<Columns | null>(null);

  const sensors = useSensors(
    useSensor(MousePointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 8 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
      // Enter fica livre para abrir a edição; só Espaço pega o card.
      keyboardCodes: { start: ["Space"], cancel: ["Escape"], end: ["Space", "Enter"] },
    }),
  );

  const grouped = groupDealsByStage(deals);
  const dealsById = new Map(deals.map((deal) => [deal.id, deal]));
  const leadsById = new Map(leads.map((lead) => [lead.id, lead]));
  const columns = dragColumns ?? toColumns(grouped);
  const activeDeal = activeId ? dealsById.get(activeId) : undefined;
  const activeColumn = activeId ? findColumn(activeId, columns) : undefined;

  const collisionDetection: CollisionDetection = (args) => {
    const pointerCollisions = pointerWithin(args);
    const collisions = pointerCollisions.length > 0 ? pointerCollisions : rectIntersection(args);
    let overId = getFirstCollision(collisions, "id");
    if (overId == null) return [];

    // Sobre a coluna em si: usa o card mais próximo dela, para a posição ficar natural.
    if (isStageId(overId) && columns[overId].length > 0) {
      const columnItems = columns[overId];
      const closest = closestCenter({
        ...args,
        droppableContainers: args.droppableContainers.filter(
          (container) => container.id !== overId && columnItems.includes(container.id as string),
        ),
      });
      overId = closest[0]?.id ?? overId;
    }
    return [{ id: overId }];
  };

  function handleDragStart({ active }: DragStartEvent) {
    setActiveId(active.id as string);
    setDragColumns(toColumns(grouped));
  }

  function handleDragOver({ active, over }: DragOverEvent) {
    if (!over) return;
    const overId = over.id;
    const translated = active.rect.current.translated;
    const isBelowOver = Boolean(
      translated && translated.top > over.rect.top + over.rect.height / 2,
    );

    setDragColumns((current) => {
      if (!current) return current;
      const from = findColumn(active.id, current);
      const to = findColumn(overId, current);
      if (!from || !to || from === to) return current;

      const target = current[to];
      const overIndex = isStageId(overId) ? target.length : target.indexOf(overId as string);
      const index =
        overIndex >= 0 ? overIndex + (isBelowOver && !isStageId(overId) ? 1 : 0) : target.length;

      return {
        ...current,
        [from]: current[from].filter((id) => id !== active.id),
        [to]: [...target.slice(0, index), active.id as string, ...target.slice(index)],
      };
    });
  }

  function resetDrag() {
    setActiveId(null);
    setDragColumns(null);
  }

  function handleDragEnd({ active, over }: DragEndEvent) {
    const current = dragColumns;
    resetDrag();
    if (!over || !current) return;

    const from = findColumn(active.id, current);
    const to = findColumn(over.id, current);
    const deal = dealsById.get(active.id as string);
    if (!from || !to || !deal) return;

    let items = current[to];
    if (from === to) {
      const oldIndex = items.indexOf(active.id as string);
      const newIndex = isStageId(over.id) ? items.length - 1 : items.indexOf(over.id as string);
      if (newIndex >= 0 && oldIndex !== newIndex) items = arrayMove(items, oldIndex, newIndex);
    }

    const position = items.indexOf(active.id as string);
    const originalPosition = grouped[deal.stage].findIndex((item) => item.id === deal.id);
    if (to === deal.stage && position === originalPosition) return;

    moveDeal(deal.id, to, position);
    if (to !== deal.stage) {
      toast.success(`“${deal.title}” movido para ${getStage(to).label}.`);
    }
  }

  const announcements: Announcements = {
    onDragStart({ active }) {
      const deal = dealsById.get(active.id as string);
      return deal ? `Você pegou o negócio “${deal.title}”.` : undefined;
    },
    onDragOver({ active, over }) {
      const deal = dealsById.get(active.id as string);
      const column = over ? findColumn(over.id, columns) : undefined;
      if (!deal || !column) return undefined;
      const position = columns[column].indexOf(active.id as string) + 1;
      return `“${deal.title}” está na etapa ${getStage(column).label}, posição ${position} de ${columns[column].length}.`;
    },
    onDragEnd({ active, over }) {
      const deal = dealsById.get(active.id as string);
      const column = over ? findColumn(over.id, columns) : undefined;
      if (!deal) return undefined;
      if (!column) return `“${deal.title}” foi solto fora de uma etapa e não mudou de lugar.`;
      return `“${deal.title}” foi solto na etapa ${getStage(column).label}, posição ${columns[column].indexOf(active.id as string) + 1}.`;
    },
    onDragCancel({ active }) {
      const deal = dealsById.get(active.id as string);
      return deal ? `Movimento cancelado. “${deal.title}” voltou ao lugar de origem.` : undefined;
    },
  };

  return (
    <DndContext
      // Id fixo: evita divergência entre servidor e cliente nos ids de acessibilidade do dnd-kit.
      id="kanban-pipeline"
      sensors={sensors}
      collisionDetection={collisionDetection}
      accessibility={{ announcements, screenReaderInstructions }}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
      onDragCancel={resetDrag}
    >
      <div
        className={cn(
          "kanban-fade-up -mx-4 flex h-[max(30rem,calc(100dvh-19rem))] scroll-px-4 [scrollbar-width:thin] gap-3 overflow-x-auto px-4 pb-3 md:-mx-6 md:scroll-px-6 md:px-6",
          // Sem encaixe forçado durante o arraste, senão a rolagem automática trava.
          activeId ? "snap-none" : "snap-x snap-mandatory sm:snap-none",
        )}
        style={{ animationDelay: "40ms" }}
      >
        {PIPELINE_STAGES.map((stage) => (
          <KanbanColumn
            key={stage.id}
            stage={stage.id}
            deals={columns[stage.id].flatMap((id) => dealsById.get(id) ?? [])}
            leadsById={leadsById}
            today={today}
            receiving={activeColumn === stage.id}
            onAddDeal={onAddDeal}
            onEditDeal={onEditDeal}
          />
        ))}
      </div>

      <DragOverlay dropAnimation={reducedMotion ? null : undefined}>
        {activeDeal ? (
          <DealCardContent
            overlay
            deal={activeDeal}
            lead={leadsById.get(activeDeal.leadId)}
            today={today}
            className="scale-[1.02] cursor-grabbing"
          />
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
