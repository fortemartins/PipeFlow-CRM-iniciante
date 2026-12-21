import { Mail, NotebookPen, Phone, Users, type LucideIcon } from "lucide-react";

import { formatDate } from "@/lib/format";
import { getUserName } from "@/lib/mock/workspaces";
import { ACTIVITY_TYPES, type Activity, type ActivityType } from "@/lib/types";

const activityIcon: Record<ActivityType, LucideIcon> = {
  ligacao: Phone,
  email: Mail,
  reuniao: Users,
  nota: NotebookPen,
};

/** Linha do tempo somente de leitura, da atividade mais recente para a mais antiga. */
export function ActivityTimeline({ activities }: { activities: Activity[] }) {
  const sorted = [...activities].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <ol>
      {sorted.map((activity) => {
        const Icon = activityIcon[activity.type];
        const label = ACTIVITY_TYPES.find((type) => type.id === activity.type)!.label;

        return (
          <li key={activity.id} className="group relative flex gap-3 pb-6 last:pb-0">
            <span
              className="bg-border absolute top-8 bottom-0 left-4 w-px group-last:hidden"
              aria-hidden="true"
            />
            <span className="bg-accent text-accent-foreground flex size-8 shrink-0 items-center justify-center rounded-full">
              <Icon className="size-4" aria-hidden="true" />
            </span>
            <div className="min-w-0 space-y-1">
              <p className="text-sm">
                <span className="font-medium">{label}</span>
                <span className="text-muted-foreground">
                  {" · "}
                  <time dateTime={activity.date}>{formatDate(activity.date)}</time>
                </span>
              </p>
              <p className="text-sm">{activity.description}</p>
              <p className="text-muted-foreground text-xs">por {getUserName(activity.authorId)}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
