"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { FormField } from "@/components/ui/form-field";
import { LoadingButton } from "@/components/ui/loading-button";
import { useForm } from "@/hooks/use-form";
import { simulateRequest } from "@/lib/mock/request";
import { validateWorkspaceName, WORKSPACE_NAME_MAX_LENGTH } from "@/lib/validations";

export function WorkspaceForm() {
  const router = useRouter();
  const form = useForm({ name: "" }, { name: validateWorkspaceName });
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const firstInvalid = form.validateAll();
    if (firstInvalid) {
      form.focusField(firstInvalid);
      return;
    }

    setSubmitting(true);
    await simulateRequest();
    toast.success(`Workspace "${form.values.name.trim()}" criado.`);
    // Navegação fake: a criação real do workspace chega no milestone de workspaces.
    router.push("/dashboard");
  }

  return (
    <form method="post" onSubmit={handleSubmit} noValidate>
      <fieldset disabled={submitting} className="grid min-w-0 gap-4">
        <FormField
          label="Nome do workspace"
          autoComplete="organization"
          placeholder="Ex.: Padaria Bom Grão"
          maxLength={WORKSPACE_NAME_MAX_LENGTH}
          autoFocus
          hint="Normalmente é o nome da sua empresa ou do seu time. Dá para mudar depois."
          {...form.field("name")}
        />
        <LoadingButton
          type="submit"
          size="lg"
          className="h-10"
          loading={submitting}
          loadingText="Criando workspace…"
        >
          Criar workspace
        </LoadingButton>
      </fieldset>
    </form>
  );
}
