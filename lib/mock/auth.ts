// Simulação de autenticação. Nenhuma credencial é validada de verdade;
// será substituída pelo Supabase Auth no milestone de autenticação real.

const MOCK_DELAY_MS = 1200;

/** Simula o tempo de resposta do servidor, para exibir os estados de carregamento. */
export function simulateRequest(ms = MOCK_DELAY_MS) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

// Endereços que forçam o estado de erro, só para validar a interface.
export const MOCK_INVALID_LOGIN_EMAIL = "erro@exemplo.com.br";
export const MOCK_TAKEN_EMAIL = "ja-cadastrado@exemplo.com.br";

export function isMockEmail(email: string, mockEmail: string) {
  return email.trim().toLowerCase() === mockEmail;
}
