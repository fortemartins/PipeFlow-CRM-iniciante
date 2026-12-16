import { LayoutDashboard } from "lucide-react";
import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/page-header";
import { EmptyState } from "@/components/ui/empty-state";

export const metadata: Metadata = { title: "Dashboard" };

export default function DashboardPage() {
  return (
    <>
      <PageHeader title="Dashboard" description="Visão geral das suas vendas." />
      <EmptyState
        icon={LayoutDashboard}
        title="Dashboard em construção"
        description="Os cards de métricas e o funil de vendas chegam em uma próxima etapa."
      />
    </>
  );
}
