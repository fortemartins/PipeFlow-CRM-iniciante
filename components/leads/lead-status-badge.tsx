import { LEAD_STATUSES, type LeadStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

/** Status do lead: ponto colorido de 8px + texto, sem caixa. */
export function LeadStatusBadge({ status }: { status: LeadStatus }) {
  const { label, dotClass } = LEAD_STATUSES.find((item) => item.id === status)!;

  return (
    <span className="inline-flex items-center gap-2 text-sm">
      <span aria-hidden="true" className={cn("size-2 shrink-0 rounded-full", dotClass)} />
      {label}
    </span>
  );
}
