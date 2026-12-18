import { CircleAlert } from "lucide-react";

/** Erro geral do formulário (ex.: credenciais inválidas), anunciado por leitores de tela. */
export function FormError({ message }: { message: string }) {
  return (
    <div
      role="alert"
      className="bg-destructive/10 text-destructive border-destructive/30 flex items-start gap-2 rounded-lg border p-3 text-sm"
    >
      <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      <p>{message}</p>
    </div>
  );
}
