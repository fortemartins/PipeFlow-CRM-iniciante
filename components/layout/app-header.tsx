"use client";

import { usePathname } from "next/navigation";

import { isActiveRoute, navigation } from "@/components/layout/navigation";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";

export function AppHeader() {
  const pathname = usePathname();
  const current = navigation.find((item) => isActiveRoute(pathname, item.href));

  return (
    <header className="bg-card border-border-subtle flex h-14 shrink-0 items-center gap-3 border-b px-4">
      <SidebarTrigger />
      <Separator orientation="vertical" className="h-5 data-vertical:self-center" />
      <span className="text-muted-foreground font-mono text-[0.6875rem] font-medium tracking-[0.15em] uppercase">
        {current?.label}
      </span>
      <div className="ml-auto">
        <ThemeToggle />
      </div>
    </header>
  );
}
