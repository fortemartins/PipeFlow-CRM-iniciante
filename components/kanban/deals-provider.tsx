"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

import type { DealInput } from "@/lib/deals";
import { deals as mockDeals } from "@/lib/mock/deals";
import type { Deal, DealStage } from "@/lib/types";

type DealsContextValue = {
  /** Negócios de todos os workspaces; cada tela filtra pelo workspace ativo. */
  deals: Deal[];
  createDeal: (workspaceId: string, input: DealInput) => void;
  updateDeal: (id: string, input: DealInput) => void;
  /**
   * Move o negócio para uma etapa. `position` é o índice dele na coluna de destino;
   * sem ele, vai para o topo da coluna.
   */
  moveDeal: (id: string, stage: DealStage, position?: number) => void;
  deleteDeal: (id: string) => void;
};

const DealsContext = createContext<DealsContextValue | null>(null);

/**
 * Insere o negócio na posição `position` da coluna (workspace + etapa) dele.
 * A ordem da lista global define a ordem dentro de cada coluna.
 */
function insertIntoColumn(list: Deal[], deal: Deal, position: number | undefined) {
  const column = list.filter(
    (item) => item.workspaceId === deal.workspaceId && item.stage === deal.stage,
  );
  const index = position ?? 0;

  if (index < column.length) {
    const target = list.indexOf(column[index]);
    return [...list.slice(0, target), deal, ...list.slice(target)];
  }
  if (column.length > 0) {
    const last = list.indexOf(column[column.length - 1]);
    return [...list.slice(0, last + 1), deal, ...list.slice(last + 1)];
  }
  return [deal, ...list];
}

/** Negócios mantidos em memória: as mudanças se perdem ao recarregar a página. */
export function DealsProvider({ children }: { children: ReactNode }) {
  const [deals, setDeals] = useState(mockDeals);

  function createDeal(workspaceId: string, input: DealInput) {
    const deal: Deal = { ...input, id: `deal-${Date.now()}`, workspaceId };
    setDeals((current) => insertIntoColumn(current, deal, 0));
  }

  function updateDeal(id: string, input: DealInput) {
    setDeals((current) => {
      const existing = current.find((deal) => deal.id === id);
      if (!existing) return current;

      const updated: Deal = { ...existing, ...input };
      // Ao mudar de etapa pelo formulário, o negócio entra no topo da nova coluna.
      if (updated.stage !== existing.stage) {
        return insertIntoColumn(
          current.filter((deal) => deal.id !== id),
          updated,
          0,
        );
      }
      return current.map((deal) => (deal.id === id ? updated : deal));
    });
  }

  function moveDeal(id: string, stage: DealStage, position?: number) {
    setDeals((current) => {
      const existing = current.find((deal) => deal.id === id);
      if (!existing) return current;

      return insertIntoColumn(
        current.filter((deal) => deal.id !== id),
        { ...existing, stage },
        position,
      );
    });
  }

  function deleteDeal(id: string) {
    setDeals((current) => current.filter((deal) => deal.id !== id));
  }

  return (
    <DealsContext.Provider value={{ deals, createDeal, updateDeal, moveDeal, deleteDeal }}>
      {children}
    </DealsContext.Provider>
  );
}

export function useDeals() {
  const context = useContext(DealsContext);
  if (!context) throw new Error("useDeals precisa estar dentro de DealsProvider.");
  return context;
}
