import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { SAMPLE_SUMMARY } from "@/features/demo-data/sample-ledger";
import { TransactionsWorkspace } from "@/features/transactions/transactions-workspace";

export const metadata: Metadata = {
  title: "Transactions",
};

export default function TransactionsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`Transactions · ${SAMPLE_SUMMARY.periodLabel}`}
        title="Transactions"
        description="Search and filter recorded INR income and expenses through 20 Dec 2026, inspect payment details, and view internal transfers separately."
        actions={
          <>
            <Button variant="outline" size="sm" asChild className="min-h-11">
              <Link href="/imports">Import CSV</Link>
            </Button>
            <Button variant="outline" size="sm" disabled className="min-h-11">
              Add transaction (Preview only)
            </Button>
          </>
        }
      />
      <TransactionsWorkspace />
    </div>
  );
}
