// Simulação de autenticação. Nenhuma credencial é validada de verdade;
// será substituída pelo Supabase Auth no milestone de autenticação real.

// Endereços que forçam o estado de erro, só para validar a interface.
export const MOCK_INVALID_LOGIN_EMAIL = "erro@exemplo.com.br";
export const MOCK_TAKEN_EMAIL = "ja-cadastrado@exemplo.com.br";

export function isMockEmail(email: string, mockEmail: string) {
  return email.trim().toLowerCase() === mockEmail;
}
