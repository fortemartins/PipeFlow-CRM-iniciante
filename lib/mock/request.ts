const MOCK_DELAY_MS = 1200;

/** Simula o tempo de resposta do servidor, para exibir os estados de carregamento. */
export function simulateRequest(ms = MOCK_DELAY_MS) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}
