"use client";

import { Plus, SearchX, Users } from "lucide-react";
import { useState } from "react";

import { PageHeader } from "@/components/layout/page-header";
import { useWorkspace } from "@/components/layout/workspace-provider";
import { DeleteLeadDialog } from "@/components/leads/delete-lead-dialog";
import { LeadFormSheet } from "@/components/leads/lead-form-sheet";
import { LeadsFilters } from "@/components/leads/leads-filters";
import { useLeadFilters, useLeads } from "@/components/leads/leads-provider";
import { LeadsTable } from "@/components/leads/leads-table";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { EMPTY_LEAD_FILTERS, filterLeads } from "@/lib/leads";
import { getWorkspaceMembers } from "@/lib/mock/workspaces";
import type { Lead } from "@/lib/types";

export function LeadsView() {
  const { activeWorkspaceId } = useWorkspace();
  // A chave fecha os painéis abertos ao trocar de workspace.
  return <WorkspaceLeads key={activeWorkspaceId} workspaceId={activeWorkspaceId} />;
}

/** Painel aberto e o lead a que se refere (mantido enquanto a animação de saída roda). */
type PanelState = { open: boolean; lead?: Lead };

function WorkspaceLeads({ workspaceId }: { workspaceId: string }) {
  const { leads, deleteLead } = useLeads();
  const [filters, setFilters] = useLeadFilters(workspaceId);
  const [formPanel, setFormPanel] = useState<PanelState>({ open: false });
  const [deletePanel, setDeletePanel] = useState<PanelState>({ open: false });

  const workspaceLeads = leads.filter((lead) => lead.workspaceId === workspaceId);
  const visibleLeads = filterLeads(workspaceLeads, filters);

  const openNewLead = () => setFormPanel({ open: true });

  return (
    <>
      <PageHeader
        title="Leads"
        description="Seus contatos e oportunidades."
        actions={
          <Button size="lg" onClick={openNewLead}>
            <Plus aria-hidden="true" />
            Novo lead
          </Button>
        }
      />

      {workspaceLeads.length === 0 ? (
        <EmptyState
          icon={Users}
          title="Você ainda não tem leads"
          description="Cadastre o primeiro para começar a acompanhar suas oportunidades."
          action={
            <Button size="lg" onClick={openNewLead}>
              Cadastrar o primeiro lead
            </Button>
          }
        />
      ) : (
        <>
          <LeadsFilters
            filters={filters}
            onChange={setFilters}
            owners={getWorkspaceMembers(workspaceId)}
          />
          <p role="status" className="text-muted-foreground text-sm">
            {visibleLeads.length === workspaceLeads.length
              ? `${workspaceLeads.length} ${workspaceLeads.length === 1 ? "lead" : "leads"}`
              : `${visibleLeads.length} de ${workspaceLeads.length} leads`}
          </p>
          {visibleLeads.length === 0 ? (
            <EmptyState
              icon={SearchX}
              title="Nenhum lead encontrado"
              description="Tente outro termo de busca ou ajuste os filtros."
              action={
                <Button variant="outline" onClick={() => setFilters(EMPTY_LEAD_FILTERS)}>
                  Limpar filtros
                </Button>
              }
            />
          ) : (
            <LeadsTable
              leads={visibleLeads}
              onEdit={(lead) => setFormPanel({ open: true, lead })}
              onDelete={(lead) => setDeletePanel({ open: true, lead })}
            />
          )}
        </>
      )}

      <LeadFormSheet
        open={formPanel.open}
        lead={formPanel.lead}
        onOpenChange={(open) => setFormPanel((panel) => ({ ...panel, open }))}
      />
      <DeleteLeadDialog
        open={deletePanel.open}
        lead={deletePanel.lead}
        onOpenChange={(open) => setDeletePanel((panel) => ({ ...panel, open }))}
        onConfirm={(lead) => deleteLead(lead.id)}
      />
    </>
  );
}
