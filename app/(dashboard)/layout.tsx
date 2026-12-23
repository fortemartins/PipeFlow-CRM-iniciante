import { cookies } from "next/headers";

import { AppHeader } from "@/components/layout/app-header";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { DealsProvider } from "@/components/kanban/deals-provider";
import { WorkspaceProvider } from "@/components/layout/workspace-provider";
import { LeadsProvider } from "@/components/leads/leads-provider";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { currentUser, workspaces } from "@/lib/mock/workspaces";
import { WORKSPACE_COOKIE } from "@/lib/workspace";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  // O componente de sidebar grava este cookie ao recolher ou expandir.
  const cookieStore = await cookies();
  const defaultOpen = cookieStore.get("sidebar_state")?.value !== "false";
  const savedWorkspaceId = cookieStore.get(WORKSPACE_COOKIE)?.value;
  const initialWorkspaceId =
    workspaces.find((workspace) => workspace.id === savedWorkspaceId)?.id ?? workspaces[0].id;

  return (
    <WorkspaceProvider workspaces={workspaces} initialWorkspaceId={initialWorkspaceId}>
      <LeadsProvider>
        <DealsProvider>
          <TooltipProvider>
            <SidebarProvider defaultOpen={defaultOpen}>
              <AppSidebar user={currentUser} />
              <SidebarInset className="min-w-0">
                <AppHeader />
                <div className="flex flex-1 flex-col gap-4 p-4 md:p-6">{children}</div>
              </SidebarInset>
            </SidebarProvider>
          </TooltipProvider>
        </DealsProvider>
      </LeadsProvider>
    </WorkspaceProvider>
  );
}
