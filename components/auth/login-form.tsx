"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { flushSync } from "react-dom";

import { FormError } from "@/components/auth/form-error";
import { FormField } from "@/components/ui/form-field";
import { LoadingButton } from "@/components/ui/loading-button";
import { useForm } from "@/hooks/use-form";
import { isMockEmail, MOCK_INVALID_LOGIN_EMAIL } from "@/lib/mock/auth";
import { simulateRequest } from "@/lib/mock/request";
import { validateEmail, validateLoginPassword } from "@/lib/validations";

export function LoginForm() {
  const router = useRouter();
  const form = useForm(
    { email: "", password: "" },
    { email: validateEmail, password: validateLoginPassword },
  );
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    setFormError(null);
    const firstInvalid = form.validateAll();
    if (firstInvalid) {
      form.focusField(firstInvalid);
      return;
    }

    setSubmitting(true);
    await simulateRequest();

    if (isMockEmail(form.values.email, MOCK_INVALID_LOGIN_EMAIL)) {
      flushSync(() => {
        setFormError("E-mail ou senha incorretos. Confira os dados e tente novamente.");
        setSubmitting(false);
      });
      form.focusField("password");
      return;
    }

    // Navegação fake: o login real chega no milestone de autenticação. O botão
    // continua em loading até a próxima tela abrir.
    router.push("/dashboard");
  }

  return (
    <form method="post" onSubmit={handleSubmit} noValidate>
      <fieldset disabled={submitting} className="grid min-w-0 gap-4">
        {formError ? <FormError message={formError} /> : null}
        <FormField
          label="E-mail"
          type="email"
          autoComplete="email"
          placeholder="voce@empresa.com"
          {...form.field("email")}
        />
        <FormField
          label="Senha"
          type="password"
          autoComplete="current-password"
          {...form.field("password")}
        />
        <LoadingButton
          type="submit"
          size="lg"
          className="h-10"
          loading={submitting}
          loadingText="Entrando…"
        >
          Entrar
        </LoadingButton>
      </fieldset>
    </form>
  );
}
