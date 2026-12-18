"use client";

import { useId, useState, type ChangeEvent } from "react";

import type { Validator } from "@/lib/validations";

type Errors<T> = Partial<Record<keyof T, string>>;

/**
 * Estado de um formulário simples de campos de texto, com validação por campo.
 * O erro aparece ao sair de um campo preenchido (blur) ou ao enviar, e some ao corrigir o valor.
 */
export function useForm<T extends Record<string, string>>(
  initialValues: T,
  validators: Record<keyof T, Validator>,
) {
  const baseId = useId();
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<Errors<T>>({});

  const fieldId = (name: keyof T & string) => `${baseId}-${name}`;

  function setError(name: keyof T, message: string | undefined) {
    setErrors((current) => ({ ...current, [name]: message }));
  }

  function field(name: keyof T & string) {
    return {
      id: fieldId(name),
      name,
      value: values[name],
      error: errors[name],
      onChange: (event: ChangeEvent<HTMLInputElement>) => {
        const value = event.target.value;
        setValues((current) => ({ ...current, [name]: value }));
        // Só revalida enquanto há erro, para não mostrar erro em campo que ainda está sendo digitado.
        if (errors[name]) setError(name, validators[name](value));
      },
      // Campo vazio só é cobrado no envio: um erro surgindo no blur empurra o layout e
      // faz o clique em um link ou botão logo abaixo se perder. O blur nunca apaga um erro
      // (como o "e-mail já cadastrado"); quem apaga é a edição do campo.
      onBlur: () => {
        const message = values[name] ? validators[name](values[name]) : undefined;
        if (message) setError(name, message);
      },
    };
  }

  /** Valida todos os campos. Devolve o primeiro campo inválido, ou `null` se estiver tudo certo. */
  function validateAll() {
    const nextErrors: Errors<T> = {};
    let firstInvalid: (keyof T & string) | null = null;

    for (const name of Object.keys(validators) as (keyof T & string)[]) {
      const message = validators[name](values[name]);
      if (message) {
        nextErrors[name] = message;
        firstInvalid ??= name;
      }
    }

    setErrors(nextErrors);
    return firstInvalid;
  }

  function focusField(name: keyof T & string) {
    document.getElementById(fieldId(name))?.focus();
  }

  return { values, field, setError, validateAll, focusField };
}
