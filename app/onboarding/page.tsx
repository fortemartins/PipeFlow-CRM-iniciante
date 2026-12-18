import type { Metadata } from "next";

import { AuthCard } from "@/components/auth/auth-card";
import { WorkspaceForm } from "@/components/onboarding/workspace-form";

export const metadata: Metadata = { title: "Bem-vindo" };

export default function OnboardingPage() {
  return (
    <AuthCard
      title="Bem-vindo ao CRM Iniciante"
      description="Para começar, crie o seu primeiro workspace. É nele que ficam seus leads, negócios e o seu time."
    >
      <WorkspaceForm />
    </AuthCard>
  );
}
