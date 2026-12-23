"use client";

import { Columns3, Plus, Users } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { DealFormDialog } from "@/components/kanban/deal-form-dialog";
import { useDeals } from "@/components/kanban/deals-provider";
import { DeleteDealDialog } from "@/components/kanban/delete-deal-dialog";
import { KanbanBoard } from "@/components/kanban/kanban-board";
import { KanbanSummary } from "@/components/kanban/kanban-summary";
import { PageHeader } from "@/components/layout/page-header";
import { useWorkspace } from "@/components/layout/workspace-provider";
import { useLeads } from "@/components/leads/leads-provider";
import { Button, buttonVariants } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { isOpenDeal, sumDealValues } from "@/lib/deals";
import { PIPELINE_STAGES, type Deal, type DealStage } from "@/lib/types";

export function KanbanView() {
  const { activeWorkspaceId } = useWorkspace();
  // A chave fecha os diálogos abertos ao trocar de workspace.
  return <WorkspaceKanban key={activeWorkspaceId} workspaceId={activeWorkspaceId} />;
}

/** Diálogo aberto e o negócio a que se refere (mantido enquanto a animação de saída roda). */
type FormPanelState = { open: boolean; deal?: Deal; stage?: DealStage };
type DeletePanelState = { open: boolean; deal?: Deal };

function WorkspaceKanban({ workspaceId }: { workspaceId: string }) {
  const { deals, deleteDeal } = useDeals();
  const { leads } = useLeads();
  const [formPanel, setFormPanel] = useState<FormPanelState>({ open: false });
  const [deletePanel, setDeletePanel] = useState<DeletePanelState>({ open: false });

  const workspaceDeals = deals.filter((deal) => deal.workspaceId === workspaceId);
  const workspaceLeads = leads.filter((lead) => lead.workspaceId === workspaceId);
  const openDeals = workspaceDeals.filter(isOpenDeal);
  const openValueByStage = PIPELINE_STAGES.map((stage) =>
    sumDealValues(openDeals.filter((deal) => deal.stage === stage.id)),
  );

  const openNewDeal = (stage?: DealStage) => setFormPanel({ open: true, stage });

  return (
    <>
      <PageHeader
        title="Kanban"
        description="O pipeline de vendas por etapa."
        actions={
          <Button size="lg" onClick={() => openNewDeal()}>
            <Plus aria-hidden="true" />
            Novo negócio
          </Button>
        }
      />

      {workspaceDeals.length === 0 ? (
        workspaceLeads.length === 0 ? (
          <EmptyState
            icon={Users}
            title="Cadastre um lead primeiro"
            description="Todo negócio é vinculado a um lead. Cadastre o primeiro contato para começar a montar seu pipeline."
            action={
              <Link href="/leads" className={buttonVariants({ size: "lg" })}>
                Ir para Leads
              </Link>
            }
          />
        ) : (
          <EmptyState
            icon={Columns3}
            title="Você ainda não tem negócios"
            description="Crie o primeiro negócio para acompanhá-lo pelas etapas do pipeline."
            action={
              <Button size="lg" onClick={() => openNewDeal()}>
                Criar o primeiro negócio
              </Button>
            }
          />
        )
      ) : (
        <>
          <KanbanSummary
            openCount={openDeals.length}
            openValue={sumDealValues(openDeals)}
            openValueByStage={openValueByStage}
          />
          <KanbanBoard
            deals={workspaceDeals}
            leads={workspaceLeads}
            onAddDeal={openNewDeal}
            onEditDeal={(deal) => setFormPanel({ open: true, deal })}
          />
        </>
      )}

      <DealFormDialog
        open={formPanel.open}
        deal={formPanel.deal}
        initialStage={formPanel.stage}
        onOpenChange={(open) => setFormPanel((panel) => ({ ...panel, open }))}
        onDelete={(deal) => {
          setFormPanel((panel) => ({ ...panel, open: false }));
          setDeletePanel({ open: true, deal });
        }}
      />
      <DeleteDealDialog
        open={deletePanel.open}
        deal={deletePanel.deal}
        onOpenChange={(open) => setDeletePanel((panel) => ({ ...panel, open }))}
        onConfirm={(deal) => deleteDeal(deal.id)}
      />
    </>
  );
}
