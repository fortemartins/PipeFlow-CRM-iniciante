import type { Member, User, Workspace } from "@/lib/types";

// Dados fictícios. Serão substituídos pelo Supabase nos milestones de backend.

export const workspaces: Workspace[] = [
  { id: "ws-1", name: "Padaria Bom Grão", plan: "free" },
  { id: "ws-2", name: "Agência Horizonte", plan: "pro" },
];

export const users: User[] = [
  { id: "user-1", name: "Ana Souza", email: "ana@exemplo.com.br" },
  { id: "user-2", name: "Bruno Lima", email: "bruno@exemplo.com.br" },
];

export const members: Member[] = [
  { id: "member-1", workspaceId: "ws-1", userId: "user-1", role: "admin" },
  { id: "member-2", workspaceId: "ws-1", userId: "user-2", role: "membro" },
  { id: "member-3", workspaceId: "ws-2", userId: "user-1", role: "admin" },
];

export const currentUser: User = users[0];

/** Pessoas que participam de um workspace (podem ser responsáveis por um lead). */
export function getWorkspaceMembers(workspaceId: string) {
  return members
    .filter((member) => member.workspaceId === workspaceId)
    .flatMap((member) => users.filter((user) => user.id === member.userId));
}

export function getUserName(userId: string) {
  return users.find((user) => user.id === userId)?.name ?? "Sem responsável";
}
