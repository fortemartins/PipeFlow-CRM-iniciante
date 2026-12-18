import type { ReactNode } from "react";

import { Brand } from "@/components/layout/brand";

/** Moldura das telas sem sidebar (acesso e onboarding): marca no topo e conteúdo centralizado. */
export function CenteredShell({ children }: { children: ReactNode }) {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-4 py-10">
      <Brand />
      <div className="w-full max-w-sm">{children}</div>
    </main>
  );
}
