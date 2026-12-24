import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { OnboardingStepper } from "@/features/accounts/onboarding-stepper";

export const metadata: Metadata = {
  title: "Account Setup",
};

export default function OnboardingPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Setup preview"
        title="Preview initial account setup"
        description="Step through how a new workspace sets its currency, first account opening balance, and monthly category budgets. No data is saved in demo mode."
      />
      <OnboardingStepper />
    </div>
  );
}
