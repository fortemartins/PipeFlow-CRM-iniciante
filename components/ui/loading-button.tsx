import { LoaderCircle } from "lucide-react";
import type { ComponentProps } from "react";

import { Button } from "@/components/ui/button";

type LoadingButtonProps = ComponentProps<typeof Button> & {
  loading?: boolean;
  /** Texto exibido no lugar do conteúdo enquanto carrega (ex.: "Entrando…"). */
  loadingText?: string;
};

/** Botão que mostra um spinner e fica desabilitado enquanto `loading` for verdadeiro. */
export function LoadingButton({
  loading = false,
  loadingText,
  disabled,
  children,
  ...props
}: LoadingButtonProps) {
  return (
    <Button disabled={disabled || loading} aria-busy={loading || undefined} {...props}>
      {loading ? <LoaderCircle className="animate-spin" aria-hidden="true" /> : null}
      {loading && loadingText ? loadingText : children}
    </Button>
  );
}
