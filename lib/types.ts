/** Tipos de domínio do CRM. Espelham as tabelas previstas para o Supabase. */

export type Plan = "free" | "pro";

export type Role = "admin" | "membro";

export type Workspace = {
  id: string;
  name: string;
  plan: Plan;
};

export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
};

export type Member = {
  id: string;
  workspaceId: string;
  userId: string;
  role: Role;
};

export type InviteStatus = "pendente" | "expirado";

export type Invite = {
  id: string;
  /** Código que vai na URL do convite (/convite/[token]). */
  token: string;
  workspaceName: string;
  invitedByName: string;
  /** E-mail da pessoa convidada. */
  email: string;
  role: Role;
  status: InviteStatus;
};

export const LEAD_STATUSES = [
  { id: "novo", label: "Novo", badgeClass: "border-info/30 bg-info/15 text-info" },
  {
    id: "em_contato",
    label: "Em contato",
    badgeClass: "border-warning/30 bg-warning/15 text-warning-foreground dark:text-warning",
  },
  {
    id: "qualificado",
    label: "Qualificado",
    badgeClass: "border-success/30 bg-success/15 text-success",
  },
  {
    id: "perdido",
    label: "Perdido",
    badgeClass: "border-destructive/30 bg-destructive/15 text-destructive",
  },
] as const;

export type LeadStatus = (typeof LEAD_STATUSES)[number]["id"];

export type Lead = {
  id: string;
  workspaceId: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  jobTitle: string;
  status: LeadStatus;
  ownerId: string;
  /** Data ISO (AAAA-MM-DD). */
  createdAt: string;
};

export const PIPELINE_STAGES = [
  { id: "novo_lead", label: "Novo Lead", colorClass: "bg-stage-1" },
  { id: "contato_realizado", label: "Contato Realizado", colorClass: "bg-stage-2" },
  { id: "proposta_enviada", label: "Proposta Enviada", colorClass: "bg-stage-3" },
  { id: "negociacao", label: "Negociação", colorClass: "bg-stage-4" },
  { id: "fechado_ganho", label: "Fechado Ganho", colorClass: "bg-stage-5" },
  { id: "fechado_perdido", label: "Fechado Perdido", colorClass: "bg-stage-6" },
] as const;

export type DealStage = (typeof PIPELINE_STAGES)[number]["id"];

export type Deal = {
  id: string;
  workspaceId: string;
  title: string;
  /** Valor estimado em reais. */
  value: number;
  stage: DealStage;
  leadId: string;
  ownerId: string;
  /** Data ISO (AAAA-MM-DD). */
  dueDate: string;
};

export const ACTIVITY_TYPES = [
  { id: "ligacao", label: "Ligação" },
  { id: "email", label: "E-mail" },
  { id: "reuniao", label: "Reunião" },
  { id: "nota", label: "Nota" },
] as const;

export type ActivityType = (typeof ACTIVITY_TYPES)[number]["id"];

export type Activity = {
  id: string;
  workspaceId: string;
  leadId: string;
  type: ActivityType;
  description: string;
  authorId: string;
  /** Data ISO (AAAA-MM-DD). */
  date: string;
};
