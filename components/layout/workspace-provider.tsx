"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

import type { Workspace } from "@/lib/types";
import { WORKSPACE_COOKIE } from "@/lib/workspace";

type WorkspaceContextValue = {
  workspaces: Workspace[];
  activeWorkspaceId: string;
  setActiveWorkspaceId: (id: string) => void;
};

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

type WorkspaceProviderProps = {
  workspaces: Workspace[];
  initialWorkspaceId: string;
  children: ReactNode;
};

/** Guarda o workspace ativo, usado pelo seletor da sidebar e pelas telas. */
export function WorkspaceProvider({
  workspaces,
  initialWorkspaceId,
  children,
}: WorkspaceProviderProps) {
  const [activeWorkspaceId, setWorkspaceId] = useState(initialWorkspaceId);

  function setActiveWorkspaceId(id: string) {
    setWorkspaceId(id);
    // Lido pelo layout no servidor, para a escolha sobreviver a um recarregamento.
    document.cookie = `${WORKSPACE_COOKIE}=${id}; path=/; max-age=31536000; samesite=lax`;
  }

  return (
    <WorkspaceContext.Provider value={{ workspaces, activeWorkspaceId, setActiveWorkspaceId }}>
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const context = useContext(WorkspaceContext);
  if (!context) throw new Error("useWorkspace precisa estar dentro de WorkspaceProvider.");
  return context;
}
