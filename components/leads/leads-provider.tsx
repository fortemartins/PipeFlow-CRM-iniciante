"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

import { todayIsoDate } from "@/lib/format";
import { EMPTY_LEAD_FILTERS, type LeadFilters, type LeadInput } from "@/lib/leads";
import { leads as mockLeads } from "@/lib/mock/leads";
import type { Lead } from "@/lib/types";

type LeadsContextValue = {
  /** Leads de todos os workspaces; cada tela filtra pelo workspace ativo. */
  leads: Lead[];
  createLead: (workspaceId: string, input: LeadInput) => void;
  updateLead: (id: string, input: LeadInput) => void;
  deleteLead: (id: string) => void;
  /** Busca e filtros da listagem, por workspace. */
  filtersByWorkspace: Record<string, LeadFilters>;
  setFilters: (workspaceId: string, filters: LeadFilters) => void;
};

const LeadsContext = createContext<LeadsContextValue | null>(null);

/** Leads mantidos em memória: as mudanças se perdem ao recarregar a página. */
export function LeadsProvider({ children }: { children: ReactNode }) {
  const [leads, setLeads] = useState(mockLeads);
  // Ficam aqui, e não na tela, para sobreviver à ida ao detalhe de um lead e à volta.
  const [filtersByWorkspace, setFiltersByWorkspace] = useState<Record<string, LeadFilters>>({});

  function setFilters(workspaceId: string, filters: LeadFilters) {
    setFiltersByWorkspace((current) => ({ ...current, [workspaceId]: filters }));
  }

  function createLead(workspaceId: string, input: LeadInput) {
    const lead: Lead = {
      ...input,
      id: `lead-${Date.now()}`,
      workspaceId,
      createdAt: todayIsoDate(),
    };
    setLeads((current) => [lead, ...current]);
  }

  function updateLead(id: string, input: LeadInput) {
    setLeads((current) => current.map((lead) => (lead.id === id ? { ...lead, ...input } : lead)));
  }

  function deleteLead(id: string) {
    setLeads((current) => current.filter((lead) => lead.id !== id));
  }

  return (
    <LeadsContext.Provider
      value={{ leads, createLead, updateLead, deleteLead, filtersByWorkspace, setFilters }}
    >
      {children}
    </LeadsContext.Provider>
  );
}

export function useLeads() {
  const context = useContext(LeadsContext);
  if (!context) throw new Error("useLeads precisa estar dentro de LeadsProvider.");
  return context;
}

/** Busca e filtros do workspace, preservados ao navegar entre as telas. */
export function useLeadFilters(workspaceId: string) {
  const { filtersByWorkspace, setFilters } = useLeads();

  return [
    filtersByWorkspace[workspaceId] ?? EMPTY_LEAD_FILTERS,
    (filters: LeadFilters) => setFilters(workspaceId, filters),
  ] as const;
}
