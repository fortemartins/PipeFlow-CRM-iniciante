import type { ReactNode } from "react";

import { Brand } from "@/components/layout/brand";
import { ThemeToggle } from "@/components/layout/theme-toggle";

/** Moldura das telas sem sidebar (acesso e onboarding): marca no topo e conteúdo centralizado. */
export function CenteredShell({ children }: { children: ReactNode }) {
  return (
    <main className="relative flex flex-1 flex-col items-center justify-center gap-6 px-4 py-10">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      <Brand />
      <div className="w-full max-w-sm">{children}</div>
    </main>
  );
}
