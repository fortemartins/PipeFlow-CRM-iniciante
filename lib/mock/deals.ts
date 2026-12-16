import type { Deal } from "@/lib/types";

export const deals: Deal[] = [
  {
    id: "deal-1",
    workspaceId: "ws-1",
    title: "Fornecimento mensal de pães",
    value: 3200,
    stage: "negociacao",
    leadId: "lead-1",
    ownerId: "user-1",
    dueDate: "2026-12-22",
  },
  {
    id: "deal-2",
    workspaceId: "ws-1",
    title: "Cestas de fim de ano",
    value: 1850,
    stage: "proposta_enviada",
    leadId: "lead-2",
    ownerId: "user-2",
    dueDate: "2026-12-18",
  },
  {
    id: "deal-3",
    workspaceId: "ws-1",
    title: "Café da manhã para eventos",
    value: 5400,
    stage: "novo_lead",
    leadId: "lead-3",
    ownerId: "user-1",
    dueDate: "2027-01-15",
  },
  {
    id: "deal-4",
    workspaceId: "ws-2",
    title: "Gestão de redes sociais",
    value: 7500,
    stage: "contato_realizado",
    leadId: "lead-4",
    ownerId: "user-1",
    dueDate: "2027-01-08",
  },
];
