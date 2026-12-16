import { Users } from "lucide-react";
import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/page-header";
import { EmptyState } from "@/components/ui/empty-state";

export const metadata: Metadata = { title: "Leads" };

export default function LeadsPage() {
  return (
    <>
      <PageHeader title="Leads" description="Seus contatos e oportunidades." />
      <EmptyState
        icon={Users}
        title="Leads em construção"
        description="A listagem, o cadastro e o detalhe dos leads chegam em uma próxima etapa."
      />
    </>
  );
}
