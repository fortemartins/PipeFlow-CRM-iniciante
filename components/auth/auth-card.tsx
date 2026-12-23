import type { ReactNode } from "react";

import { Card, CardContent, CardDescription, CardFooter, CardHeader } from "@/components/ui/card";

type AuthCardProps = {
  title: string;
  description?: string;
  children: ReactNode;
  /** Rodapé do card, normalmente o link para a tela vizinha (ex.: "Não tem conta?"). */
  footer?: ReactNode;
};

/** Cartão padrão das telas de acesso (login, cadastro, convite e onboarding). */
export function AuthCard({ title, description, children, footer }: AuthCardProps) {
  return (
    <Card className="[--card-spacing:--spacing(6)]">
      <CardHeader>
        <h1 className="font-heading text-xl font-bold tracking-[-0.03em]">{title}</h1>
        {description ? <CardDescription>{description}</CardDescription> : null}
      </CardHeader>
      <CardContent>{children}</CardContent>
      {footer ? (
        <CardFooter className="text-muted-foreground justify-center gap-1 text-sm">
          {footer}
        </CardFooter>
      ) : null}
    </Card>
  );
}
