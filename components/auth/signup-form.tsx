"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { flushSync } from "react-dom";

import { FormField } from "@/components/ui/form-field";
import { LoadingButton } from "@/components/ui/loading-button";
import { useForm } from "@/hooks/use-form";
import { isMockEmail, MOCK_TAKEN_EMAIL } from "@/lib/mock/auth";
import { simulateRequest } from "@/lib/mock/request";
import {
  PASSWORD_MIN_LENGTH,
  validateEmail,
  validateNewPassword,
  validatePersonName,
} from "@/lib/validations";

export function SignupForm() {
  const router = useRouter();
  const form = useForm(
    { name: "", email: "", password: "" },
    { name: validatePersonName, email: validateEmail, password: validateNewPassword },
  );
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

    if (isMockEmail(form.values.email, MOCK_TAKEN_EMAIL)) {
      flushSync(() => {
        form.setError("email", "Este e-mail já está cadastrado. Tente entrar na sua conta.");
        setSubmitting(false);
      });
      form.focusField("email");
      return;
    }

    // Navegação fake: depois do cadastro, o primeiro acesso passa pelo onboarding.
    router.push("/onboarding");
  }

  return (
    <form method="post" onSubmit={handleSubmit} noValidate>
      <fieldset disabled={submitting} className="grid min-w-0 gap-4">
        <FormField
          label="Nome"
          autoComplete="name"
          placeholder="Seu nome"
          {...form.field("name")}
        />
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
          autoComplete="new-password"
          hint={`Mínimo de ${PASSWORD_MIN_LENGTH} caracteres.`}
          {...form.field("password")}
        />
        <LoadingButton
          type="submit"
          size="lg"
          className="h-10"
          loading={submitting}
          loadingText="Criando conta…"
        >
          Criar conta
        </LoadingButton>
      </fieldset>
    </form>
  );
}
