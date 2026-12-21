import type { Metadata } from "next";

import { LeadDetail } from "@/components/leads/lead-detail";

export const metadata: Metadata = { title: "Detalhe do lead" };

export default async function LeadPage({ params }: PageProps<"/leads/[id]">) {
  const { id } = await params;
  return <LeadDetail leadId={id} />;
}
