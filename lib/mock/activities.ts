import type { Activity } from "@/lib/types";

export const activities: Activity[] = [
  {
    id: "activity-1",
    workspaceId: "ws-1",
    leadId: "lead-1",
    type: "reuniao",
    description: "Degustação realizada. Pediu proposta para entrega diária.",
    authorId: "user-1",
    date: "2026-12-08",
  },
  {
    id: "activity-2",
    workspaceId: "ws-1",
    leadId: "lead-2",
    type: "ligacao",
    description: "Confirmou interesse nas cestas para os funcionários.",
    authorId: "user-2",
    date: "2026-12-11",
  },
  {
    id: "activity-3",
    workspaceId: "ws-2",
    leadId: "lead-4",
    type: "email",
    description: "Enviado portfólio com três exemplos de campanhas.",
    authorId: "user-1",
    date: "2026-12-12",
  },
];
