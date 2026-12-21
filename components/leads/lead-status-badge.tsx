import { Badge } from "@/components/ui/badge";
import { LEAD_STATUSES, type LeadStatus } from "@/lib/types";

export function LeadStatusBadge({ status }: { status: LeadStatus }) {
  const { label, badgeClass } = LEAD_STATUSES.find((item) => item.id === status)!;

  return (
    <Badge variant="outline" className={badgeClass}>
      {label}
    </Badge>
  );
}
