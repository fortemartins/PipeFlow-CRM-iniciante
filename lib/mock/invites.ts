import type { Invite } from "@/lib/types";

// Dados fictícios. Serão substituídos pelo Supabase nos milestones de backend.
// Para ver cada estado da tela, acesse /convite/valido, /convite/expirado
// ou qualquer outro código (convite inválido).

export const invites: Invite[] = [
  {
    id: "invite-1",
    token: "valido",
    workspaceName: "Estúdio Maré Alta",
    invitedByName: "Carla Mendes",
    email: "rafael@exemplo.com.br",
    role: "membro",
    status: "pendente",
  },
  {
    id: "invite-2",
    token: "expirado",
    workspaceName: "Estúdio Maré Alta",
    invitedByName: "Carla Mendes",
    email: "rafael@exemplo.com.br",
    role: "membro",
    status: "expirado",
  },
];

export function getInviteByToken(token: string) {
  return invites.find((invite) => invite.token === token);
}
