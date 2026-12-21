"use client";

import { useId, useState, type FormEvent } from "react";
import { toast } from "sonner";

import { useWorkspace } from "@/components/layout/workspace-provider";
import { useLeads } from "@/components/leads/leads-provider";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { LoadingButton } from "@/components/ui/loading-button";
import { SelectField } from "@/components/ui/select-field";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useForm } from "@/hooks/use-form";
import { simulateRequest } from "@/lib/mock/request";
import { currentUser, getWorkspaceMembers } from "@/lib/mock/workspaces";
import { LEAD_STATUSES, type Lead, type LeadStatus } from "@/lib/types";
import {
  validateCompany,
  validateLeadEmail,
  validateLeadName,
  validateOptional,
  validatePhone,
} from "@/lib/validations";

const statusOptions = LEAD_STATUSES.map(({ id, label }) => ({ value: id, label }));

type LeadFormSheetProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Lead em edição. Sem ele, o formulário cadastra um novo. */
  lead?: Lead;
};

export function LeadFormSheet({ open, onOpenChange, lead }: LeadFormSheetProps) {
  const [saving, setSaving] = useState(false);

  return (
    <Sheet
      open={open}
      onOpenChange={(next) => {
        // Não deixa fechar no meio do salvamento.
        if (!saving) onOpenChange(next);
      }}
    >
      <SheetContent className="gap-0 data-[side=right]:w-full data-[side=right]:sm:max-w-md">
        <SheetHeader className="border-b">
          <SheetTitle>{lead ? "Editar lead" : "Novo lead"}</SheetTitle>
          <SheetDescription>
            {lead ? "Atualize os dados do contato." : "Cadastre um novo contato neste workspace."}
          </SheetDescription>
        </SheetHeader>
        <LeadForm
          key={lead?.id ?? "novo"}
          lead={lead}
          saving={saving}
          onSavingChange={setSaving}
          onClose={() => onOpenChange(false)}
        />
      </SheetContent>
    </Sheet>
  );
}

type LeadFormProps = {
  lead?: Lead;
  saving: boolean;
  onSavingChange: (saving: boolean) => void;
  onClose: () => void;
};

function LeadForm({ lead, saving, onSavingChange, onClose }: LeadFormProps) {
  const baseId = useId();
  const { activeWorkspaceId } = useWorkspace();
  const { createLead, updateLead } = useLeads();
  const form = useForm(
    {
      name: lead?.name ?? "",
      email: lead?.email ?? "",
      phone: lead?.phone ?? "",
      company: lead?.company ?? "",
      jobTitle: lead?.jobTitle ?? "",
    },
    {
      name: validateLeadName,
      email: validateLeadEmail,
      phone: validatePhone,
      company: validateCompany,
      jobTitle: validateOptional,
    },
  );
  const [status, setStatus] = useState<LeadStatus>(lead?.status ?? "novo");
  const [ownerId, setOwnerId] = useState(lead?.ownerId ?? currentUser.id);

  const ownerOptions = getWorkspaceMembers(activeWorkspaceId).map((user) => ({
    value: user.id,
    label: user.name,
  }));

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
      name: form.values.name.trim(),
      email: form.values.email.trim(),
      phone: form.values.phone.trim(),
      company: form.values.company.trim(),
      jobTitle: form.values.jobTitle.trim(),
      status,
      ownerId,
    };
    if (lead) updateLead(lead.id, input);
    else createLead(activeWorkspaceId, input);

    onSavingChange(false);
    toast.success(lead ? "Lead atualizado." : "Lead cadastrado.");
    onClose();
  }

  return (
    <form method="post" noValidate onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
      <fieldset
        disabled={saving}
        className="grid min-h-0 flex-1 content-start gap-4 overflow-y-auto p-4"
      >
        <FormField label="Nome" maxLength={80} autoComplete="off" {...form.field("name")} />
        <FormField
          label="E-mail"
          type="email"
          inputMode="email"
          maxLength={120}
          autoComplete="off"
          {...form.field("email")}
        />
        <FormField
          label="Telefone (opcional)"
          type="tel"
          inputMode="tel"
          placeholder="(11) 90000-0000"
          maxLength={20}
          autoComplete="off"
          {...form.field("phone")}
        />
        <FormField label="Empresa" maxLength={80} autoComplete="off" {...form.field("company")} />
        <FormField
          label="Cargo (opcional)"
          maxLength={80}
          autoComplete="off"
          {...form.field("jobTitle")}
        />
        <SelectField
          id={`${baseId}-status`}
          label="Status"
          value={status}
          options={statusOptions}
          onChange={setStatus}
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
      </fieldset>
      <SheetFooter className="flex-row justify-end border-t">
        <Button type="button" variant="outline" size="lg" disabled={saving} onClick={onClose}>
          Cancelar
        </Button>
        <LoadingButton type="submit" size="lg" loading={saving} loadingText="Salvando…">
          {lead ? "Salvar alterações" : "Cadastrar lead"}
        </LoadingButton>
      </SheetFooter>
    </form>
  );
}
