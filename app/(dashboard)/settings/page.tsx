import { Settings } from "lucide-react";
import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/page-header";
import { EmptyState } from "@/components/ui/empty-state";

export const metadata: Metadata = { title: "Configurações" };

export default function SettingsPage() {
  return (
    <>
      <PageHeader title="Configurações" description="Membros, convites e plano do workspace." />
      <EmptyState
        icon={Settings}
        title="Configurações em construção"
        description="A gestão de membros, convites e plano chega em uma próxima etapa."
      />
    </>
  );
}
