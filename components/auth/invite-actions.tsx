"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { LoadingButton } from "@/components/ui/loading-button";
import { simulateRequest } from "@/lib/mock/request";

export function InviteActions({ workspaceName }: { workspaceName: string }) {
  const router = useRouter();
  const [accepting, setAccepting] = useState(false);

  async function handleAccept() {
    setAccepting(true);
    await simulateRequest();
    toast.success(`Você entrou em ${workspaceName}.`);
    // Navegação fake: o vínculo real com o workspace chega no milestone de workspaces.
    router.push("/dashboard");
  }

  return (
    <LoadingButton
      size="lg"
      className="h-10 w-full"
      loading={accepting}
      loadingText="Entrando…"
      onClick={handleAccept}
    >
      Aceitar convite
    </LoadingButton>
  );
}
