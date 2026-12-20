import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { BudgetsWorkspace } from "@/features/budgets/budgets-workspace";
import { SAMPLE_SUMMARY } from "@/features/demo-data/sample-ledger";

export const metadata: Metadata = {
  title: "Budgets",
};

export default function BudgetsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`Monthly Budgets · ${SAMPLE_SUMMARY.periodLabel}`}
        title="Monthly Budgets"
        description="Track monthly category limits for December so far (1–20 Dec 2026). Warnings appear from 80% through 100%, and only spending above 100% is marked exceeded."
        actions={
          <Button variant="outline" size="sm" disabled className="min-h-11">
            Set category limit (Preview only)
          </Button>
        }
      />
      <BudgetsWorkspace />
    </div>
  );
}
