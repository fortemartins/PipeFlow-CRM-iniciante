import { normalizeText } from "@/lib/format";
import type { Lead, LeadStatus } from "@/lib/types";

/** Campos preenchidos no formulário; o restante é definido ao salvar. */
export type LeadInput = Omit<Lead, "id" | "workspaceId" | "createdAt">;

export type LeadFilters = {
  query: string;
  status: LeadStatus | "todos";
  /** Id do responsável, ou "todos". */
  ownerId: string;
  /** Limites da data de cadastro, em ISO (AAAA-MM-DD). Vazio = sem limite. */
  from: string;
  to: string;
};

export const EMPTY_LEAD_FILTERS: LeadFilters = {
  query: "",
  status: "todos",
  ownerId: "todos",
  from: "",
  to: "",
};

export function hasActiveFilters(filters: LeadFilters) {
  return (Object.keys(EMPTY_LEAD_FILTERS) as (keyof LeadFilters)[]).some(
    (key) => filters[key] !== EMPTY_LEAD_FILTERS[key],
  );
}

/** Aplica busca (nome ou empresa) e filtros. Os mais recentes vêm primeiro. */
export function filterLeads(leads: Lead[], filters: LeadFilters) {
  const query = normalizeText(filters.query);

  return leads
    .filter(
      (lead) =>
        (!query ||
          normalizeText(lead.name).includes(query) ||
          normalizeText(lead.company).includes(query)) &&
        (filters.status === "todos" || lead.status === filters.status) &&
        (filters.ownerId === "todos" || lead.ownerId === filters.ownerId) &&
        (!filters.from || lead.createdAt >= filters.from) &&
        (!filters.to || lead.createdAt <= filters.to),
    )
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
