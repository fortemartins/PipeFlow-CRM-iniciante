import { Columns3 } from "lucide-react";
import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/page-header";
import { EmptyState } from "@/components/ui/empty-state";

export const metadata: Metadata = { title: "Kanban" };

export default function KanbanPage() {
  return (
    <>
      <PageHeader title="Kanban" description="O pipeline de vendas por etapa." />
      <EmptyState
        icon={Columns3}
        title="Kanban em construção"
        description="O pipeline de vendas com arrastar e soltar chega em uma próxima etapa."
      />
    </>
  );
}
