"use client";

import { Building2, Check, ChevronsUpDown } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";
import type { Workspace } from "@/lib/types";

const planLabel = { free: "Plano Free", pro: "Plano Pro" } as const;

type WorkspaceSwitcherProps = {
  workspaces: Workspace[];
  activeId: string;
  onSelect: (id: string) => void;
};

export function WorkspaceSwitcher({ workspaces, activeId, onSelect }: WorkspaceSwitcherProps) {
  const active = workspaces.find((workspace) => workspace.id === activeId) ?? workspaces[0];

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger render={<SidebarMenuButton size="lg" />}>
            <span className="bg-sidebar-primary text-sidebar-primary-foreground flex size-8 shrink-0 items-center justify-center rounded-md">
              <Building2 aria-hidden="true" />
            </span>
            <span className="grid flex-1 text-left leading-tight">
              <span className="truncate font-semibold">{active.name}</span>
              <span className="text-sidebar-foreground/70 truncate text-xs">
                {planLabel[active.plan]}
              </span>
            </span>
            <ChevronsUpDown className="ml-auto" aria-hidden="true" />
          </DropdownMenuTrigger>
          <DropdownMenuContent className="min-w-56">
            <DropdownMenuGroup>
              <DropdownMenuLabel>Workspaces</DropdownMenuLabel>
              {workspaces.map((workspace) => (
                <DropdownMenuItem key={workspace.id} onClick={() => onSelect(workspace.id)}>
                  <Building2 aria-hidden="true" />
                  <span className="truncate">{workspace.name}</span>
                  {workspace.id === active.id ? (
                    <Check className="ml-auto" aria-label="Selecionado" />
                  ) : null}
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
