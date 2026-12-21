"use client";

import { ArrowLeft, History, Pencil, Trash2, UserX } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { startTransition, useState, type ReactNode } from "react";

import { PageHeader } from "@/components/layout/page-header";
import { useWorkspace } from "@/components/layout/workspace-provider";
import { ActivityTimeline } from "@/components/leads/activity-timeline";
import { DeleteLeadDialog } from "@/components/leads/delete-lead-dialog";
import { LeadFormSheet } from "@/components/leads/lead-form-sheet";
import { LeadStatusBadge } from "@/components/leads/lead-status-badge";
import { useLeads } from "@/components/leads/leads-provider";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { formatDate } from "@/lib/format";
import { activities } from "@/lib/mock/activities";
import { getUserName } from "@/lib/mock/workspaces";

export function LeadDetail({ leadId }: { leadId: string }) {
  const router = useRouter();
  const { activeWorkspaceId } = useWorkspace();
  const { leads, deleteLead } = useLeads();
  const [editing, setEditing] = useState(false);
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  const lead = leads.find((item) => item.id === leadId && item.workspaceId === activeWorkspaceId);

  if (!lead) {
    return (
      <EmptyState
        icon={UserX}
        title="Lead não encontrado"
        description="Ele não existe neste workspace ou foi cadastrado antes de a página ser recarregada."
        action={
          <Link href="/leads" className={buttonVariants({ variant: "outline" })}>
            Voltar para os leads
          </Link>
        }
      />
    );
  }

  const leadActivities = activities.filter((activity) => activity.leadId === lead.id);

  return (
    <>
      <Link
        href="/leads"
        className="text-muted-foreground hover:text-foreground flex w-fit items-center gap-1.5 text-sm"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Leads
      </Link>

      <PageHeader
        title={lead.name}
        description={[lead.jobTitle, lead.company].filter(Boolean).join(" · ")}
        actions={
          <>
            <Button variant="outline" size="lg" onClick={() => setEditing(true)}>
              <Pencil aria-hidden="true" />
              Editar
            </Button>
            <Button variant="destructive" size="lg" onClick={() => setConfirmingDelete(true)}>
              <Trash2 aria-hidden="true" />
              Excluir
            </Button>
          </>
        }
      />

      <div className="grid items-start gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Perfil</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid gap-3 text-sm">
              <ProfileItem label="Status">
                <LeadStatusBadge status={lead.status} />
              </ProfileItem>
              <ProfileItem label="E-mail">
                <a href={`mailto:${lead.email}`} className="hover:underline">
                  {lead.email}
                </a>
              </ProfileItem>
              <ProfileItem label="Telefone">{lead.phone || "Não informado"}</ProfileItem>
              <ProfileItem label="Empresa">{lead.company}</ProfileItem>
              <ProfileItem label="Cargo">{lead.jobTitle || "Não informado"}</ProfileItem>
              <ProfileItem label="Responsável">{getUserName(lead.ownerId)}</ProfileItem>
              <ProfileItem label="Cadastrado em">{formatDate(lead.createdAt)}</ProfileItem>
            </dl>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Atividades</CardTitle>
          </CardHeader>
          <CardContent>
            {leadActivities.length > 0 ? (
              <ActivityTimeline activities={leadActivities} />
            ) : (
              <EmptyState
                icon={History}
                title="Nenhuma atividade ainda"
                description="O registro de ligações, e-mails, reuniões e notas chega em uma próxima etapa."
              />
            )}
          </CardContent>
        </Card>
      </div>

      <LeadFormSheet open={editing} onOpenChange={setEditing} lead={lead} />
      <DeleteLeadDialog
        open={confirmingDelete}
        onOpenChange={setConfirmingDelete}
        lead={lead}
        onConfirm={({ id }) => {
          // Na mesma transição, para não piscar "não encontrado" antes de voltar à lista.
          startTransition(() => {
            deleteLead(id);
            router.push("/leads");
          });
        }}
      />
    </>
  );
}

function ProfileItem({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-0.5">
      <dt className="text-muted-foreground text-xs">{label}</dt>
      <dd className="break-words">{children}</dd>
    </div>
  );
}
