import { Columns3 } from "lucide-react";
import Link from "next/link";

export function Brand() {
  return (
    <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight">
      <span className="bg-primary text-primary-foreground flex size-8 items-center justify-center rounded-lg">
        <Columns3 className="size-4" aria-hidden="true" />
      </span>
      CRM Iniciante
    </Link>
  );
}
