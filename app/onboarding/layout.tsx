import { CenteredShell } from "@/components/layout/centered-shell";

// Layout próprio, sem sidebar: o workspace ainda não existe nesta etapa.
export default function OnboardingLayout({ children }: { children: React.ReactNode }) {
  return <CenteredShell>{children}</CenteredShell>;
}
