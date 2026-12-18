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
