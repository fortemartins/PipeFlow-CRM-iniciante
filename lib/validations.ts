import { parseCurrencyInput } from "@/lib/deals";

/** Cada validador devolve a mensagem de erro, ou `undefined` quando o valor é válido. */
export type Validator = (value: string) => string | undefined;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateEmail: Validator = (value) => {
  const email = value.trim();
  if (!email) return "Informe seu e-mail.";
  if (!EMAIL_PATTERN.test(email)) return "Digite um e-mail válido, como nome@empresa.com.";
};

/** Login: só exige que a senha tenha sido preenchida. */
export const validateLoginPassword: Validator = (value) => {
  if (!value) return "Informe sua senha.";
};

export const PASSWORD_MIN_LENGTH = 8;

export const validateNewPassword: Validator = (value) => {
  if (!value) return "Crie uma senha.";
  if (value.length < PASSWORD_MIN_LENGTH) {
    return `A senha deve ter pelo menos ${PASSWORD_MIN_LENGTH} caracteres.`;
  }
};

export const validatePersonName: Validator = (value) => {
  const name = value.trim();
  if (!name) return "Informe seu nome.";
  if (name.length < 2) return "O nome deve ter pelo menos 2 caracteres.";
};

export const WORKSPACE_NAME_MAX_LENGTH = 60;

export const validateWorkspaceName: Validator = (value) => {
  const name = value.trim();
  if (!name) return "Informe o nome do workspace.";
  if (name.length < 2) return "O nome deve ter pelo menos 2 caracteres.";
  if (name.length > WORKSPACE_NAME_MAX_LENGTH) {
    return `O nome deve ter no máximo ${WORKSPACE_NAME_MAX_LENGTH} caracteres.`;
  }
};

export const validateLeadName: Validator = (value) => {
  const name = value.trim();
  if (!name) return "Informe o nome do lead.";
  if (name.length < 2) return "O nome deve ter pelo menos 2 caracteres.";
};

export const validateLeadEmail: Validator = (value) => {
  if (!value.trim()) return "Informe o e-mail do lead.";
  return validateEmail(value);
};

export const validateCompany: Validator = (value) => {
  if (!value.trim()) return "Informe a empresa.";
};

/** Opcional; quando preenchido, precisa ter DDD (10 ou 11 dígitos). */
export const validatePhone: Validator = (value) => {
  if (!value.trim()) return;
  const digits = value.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 11) {
    return "Digite o telefone com DDD, como (11) 90000-0000.";
  }
};

/** Campo livre, sem exigências. */
export const validateOptional: Validator = () => undefined;

export const DEAL_TITLE_MAX_LENGTH = 80;

export const validateDealTitle: Validator = (value) => {
  const title = value.trim();
  if (!title) return "Informe o título do negócio.";
  if (title.length < 2) return "O título deve ter pelo menos 2 caracteres.";
  if (title.length > DEAL_TITLE_MAX_LENGTH) {
    return `O título deve ter no máximo ${DEAL_TITLE_MAX_LENGTH} caracteres.`;
  }
};

export const DEAL_VALUE_MAX = 1_000_000_000;

export const validateDealValue: Validator = (value) => {
  if (!value.trim()) return "Informe o valor do negócio.";
  const amount = parseCurrencyInput(value);
  if (amount === null) return "Digite um valor válido, como 1.500,00.";
  if (amount <= 0) return "O valor deve ser maior que zero.";
  if (amount > DEAL_VALUE_MAX) return "O valor informado é alto demais.";
};

const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

export const validateDealDueDate: Validator = (value) => {
  if (!value) return "Informe o prazo do negócio.";
  if (!ISO_DATE_PATTERN.test(value)) return "Informe uma data válida.";
};
