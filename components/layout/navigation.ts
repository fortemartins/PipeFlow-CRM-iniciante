import { Columns3, LayoutDashboard, Settings, Users } from "lucide-react";

export const navigation = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/leads", label: "Leads", icon: Users },
  { href: "/kanban", label: "Kanban", icon: Columns3 },
  { href: "/settings", label: "Configurações", icon: Settings },
] as const;

/** Um item fica ativo na própria rota e nas rotas filhas (ex.: /leads/123). */
export function isActiveRoute(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}
