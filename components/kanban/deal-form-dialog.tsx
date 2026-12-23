"use client";

import Link from "next/link";
import { useId, useState, type FormEvent } from "react";
import { toast } from "sonner";

import { useDeals } from "@/components/kanban/deals-provider";
import { useWorkspace } from "@/components/layout/workspace-provider";
import { useLeads } from "@/components/leads/leads-provider";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { FormField } from "@/components/ui/form-field";
import { LoadingButton } from "@/components/ui/loading-button";
import { SelectField } from "@/components/ui/select-field";
import { useForm } from "@/hooks/use-form";
import { formatCurrencyInput, parseCurrencyInput } from "@/lib/deals";
import { simulateRequest } from "@/lib/mock/request";
import { currentUser, getWorkspaceMembers } from "@/lib/mock/workspaces";
import { PIPELINE_STAGES, type Deal, type DealStage } from "@/lib/types";
import {
  DEAL_TITLE_MAX_LENGTH,
  validateDealDueDate,
  validateDealTitle,
  validateDealValue,
} from "@/lib/validations";

const stageOptions = PIPELINE_STAGES.map(({ id, label }) => ({ value: id, label }));

/** Prazo sugerido para um negócio novo: daqui a 15 dias. */
function defaultDueDate() {
  const date = new Date();
  date.setDate(date.getDate() + 15);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

type DealFormDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Negócio em edição. Sem ele, o formulário cria um novo. */
  deal?: Deal;
  /** Etapa sugerida ao criar (ex.: botão "+" de uma coluna). */
  initialStage?: DealStage;
  /** Pede a exclusão do negócio em edição (a confirmação fica por conta de quem chama). */
  onDelete?: (deal: Deal) => void;
};

export function DealFormDialog({
  open,
  onOpenChange,
  deal,
  initialStage,
  onDelete,
}: DealFormDialogProps) {
  const [saving, setSaving] = useState(false);

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        // Não deixa fechar no meio do salvamento.
        if (!saving) onOpenChange(next);
      }}
    >
      <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{deal ? "Editar negócio" : "Novo negócio"}</DialogTitle>
          <DialogDescription>
            {deal
              ? "Atualize os dados da oportunidade."
              : "Cadastre uma oportunidade no pipeline deste workspace."}
          </DialogDescription>
        </DialogHeader>
        <DealForm
          key={deal?.id ?? "novo"}
          deal={deal}
          initialStage={initialStage}
          saving={saving}
          onSavingChange={setSaving}
          onClose={() => onOpenChange(false)}
          onDelete={onDelete}
        />
      </DialogContent>
    </Dialog>
  );
}

type DealFormProps = Pick<DealFormDialogProps, "deal" | "initialStage" | "onDelete"> & {
  saving: boolean;
  onSavingChange: (saving: boolean) => void;
  onClose: () => void;
};

function DealForm({
  deal,
  initialStage,
  saving,
  onSavingChange,
  onClose,
  onDelete,
}: DealFormProps) {
  const baseId = useId();
  const { activeWorkspaceId } = useWorkspace();
  const { leads } = useLeads();
  const { createDeal, updateDeal } = useDeals();

  const leadOptions = leads
    .filter((lead) => lead.workspaceId === activeWorkspaceId)
    .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"))
    .map((lead) => ({ value: lead.id, label: `${lead.name} (${lead.company})` }));
  const members = getWorkspaceMembers(activeWorkspaceId);
  const ownerOptions = members.map((user) => ({ value: user.id, label: user.name }));

  const form = useForm(
    {
      title: deal?.title ?? "",
      value: deal ? formatCurrencyInput(deal.value) : "",
      dueDate: deal?.dueDate ?? defaultDueDate(),
    },
    {
      title: validateDealTitle,
      value: validateDealValue,
      dueDate: validateDealDueDate,
    },
  );
  const [leadId, setLeadId] = useState(
    leadOptions.find((option) => option.value === deal?.leadId)?.value ??
      leadOptions[0]?.value ??
      "",
  );
  const [ownerId, setOwnerId] = useState(
    ownerOptions.find((option) => option.value === (deal?.ownerId ?? currentUser.id))?.value ??
      ownerOptions[0]?.value ??
      "",
  );
  const [stage, setStage] = useState<DealStage>(deal?.stage ?? initialStage ?? "novo_lead");

  // Sem leads no workspace, não há a quem vincular o negócio.
  if (leadOptions.length === 0) {
    return (
      <div className="grid gap-4">
        <p className="text-muted-foreground text-sm">
          Todo negócio é vinculado a um lead. Cadastre um lead neste workspace antes de criar o
          primeiro negócio.
        </p>
        <DialogFooter>
          <Button variant="outline" size="lg" onClick={onClose}>
            Fechar
          </Button>
          <Link href="/leads" className={buttonVariants({ size: "lg" })}>
            Ir para Leads
          </Link>
        </DialogFooter>
      </div>
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const invalidField = form.validateAll();
    if (invalidField) {
      form.focusField(invalidField);
      return;
    }

    onSavingChange(true);
    await simulateRequest();

    const input = {
      title: form.values.title.trim(),
      value: parseCurrencyInput(form.values.value) ?? 0,
      stage,
      leadId,
      ownerId,
      dueDate: form.values.dueDate,
    };
    if (deal) updateDeal(deal.id, input);
    else createDeal(activeWorkspaceId, input);

    onSavingChange(false);
    toast.success(deal ? "Negócio atualizado." : "Negócio criado.");
    onClose();
  }

  return (
    <form method="post" noValidate onSubmit={handleSubmit} className="grid gap-4">
      <fieldset disabled={saving} className="grid min-w-0 gap-4">
        <FormField
          label="Título"
          maxLength={DEAL_TITLE_MAX_LENGTH}
          autoComplete="off"
          placeholder="Ex.: Fornecimento mensal de pães"
          {...form.field("title")}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            label="Valor (R$)"
            inputMode="decimal"
            autoComplete="off"
            placeholder="0,00"
            className="h-10 tabular-nums"
            {...form.field("value")}
          />
          <FormField label="Prazo" type="date" {...form.field("dueDate")} />
        </div>
        <SelectField
          id={`${baseId}-lead`}
          label="Lead"
          value={leadId}
          options={leadOptions}
          onChange={setLeadId}
          disabled={saving}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <SelectField
            id={`${baseId}-stage`}
            label="Etapa"
            value={stage}
            options={stageOptions}
            onChange={setStage}
            disabled={saving}
          />
          <SelectField
            id={`${baseId}-owner`}
            label="Responsável"
            value={ownerId}
            options={ownerOptions}
            onChange={setOwnerId}
            disabled={saving}
          />
        </div>
      </fieldset>
      <DialogFooter>
        {deal && onDelete ? (
          <Button
            type="button"
            variant="destructive"
            size="lg"
            disabled={saving}
            className="sm:mr-auto"
            onClick={() => onDelete(deal)}
          >
            Excluir
          </Button>
        ) : null}
        <Button type="button" variant="outline" size="lg" disabled={saving} onClick={onClose}>
          Cancelar
        </Button>
        <LoadingButton type="submit" size="lg" loading={saving} loadingText="Salvando…">
          {deal ? "Salvar alterações" : "Criar negócio"}
        </LoadingButton>
      </DialogFooter>
    </form>
  );
}
