import type { Metadata } from "next";
import Link from "next/link";

import { AuthCard } from "@/components/auth/auth-card";
import { InviteActions } from "@/components/auth/invite-actions";
import { buttonVariants } from "@/components/ui/button";
import { getInviteByToken } from "@/lib/mock/invites";
import type { Role } from "@/lib/types";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Convite" };

const ROLE_LABELS: Record<Role, string> = { admin: "Admin", membro: "Membro" };

export default async function ConvitePage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const invite = getInviteByToken(token);

  if (!invite) {
    return (
      <InviteUnavailable
        title="Convite inválido"
        description="Não encontramos este convite. Confira o link que você recebeu por e-mail."
      />
    );
  }

  if (invite.status === "expirado") {
    return (
      <InviteUnavailable
        title="Convite expirado"
        description={`Este convite para ${invite.workspaceName} não é mais válido. Peça a um admin do workspace para enviar um novo.`}
      />
    );
  }

  return (
    <AuthCard
      title={`Entrar em ${invite.workspaceName}`}
      description={`${invite.invitedByName} convidou você para colaborar neste workspace.`}
      footer={
        <>
          Ainda não tem conta?
          <Link href="/cadastro" className="text-primary-ink font-medium hover:underline">
            Criar conta
          </Link>
        </>
      }
    >
      <div className="grid gap-4">
        <dl className="bg-muted/50 grid gap-2 rounded-lg border p-3 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Convite para</dt>
            <dd className="truncate font-medium">{invite.email}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Seu papel</dt>
            <dd className="font-medium">{ROLE_LABELS[invite.role]}</dd>
          </div>
        </dl>
        <InviteActions workspaceName={invite.workspaceName} />
      </div>
    </AuthCard>
  );
}

function InviteUnavailable({ title, description }: { title: string; description: string }) {
  return (
    <AuthCard title={title} description={description}>
      <Link href="/login" className={cn(buttonVariants({ size: "lg" }), "h-10 w-full")}>
        Ir para o login
      </Link>
    </AuthCard>
  );
}
