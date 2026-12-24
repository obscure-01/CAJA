import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { AccountsWorkspace, TransferPreviewDialog } from "@/features/accounts/accounts-workspace";
import { SAMPLE_SUMMARY } from "@/features/demo-data/sample-ledger";
import { formatCalendarDate } from "@/lib/formatting/date";

export const metadata: Metadata = {
  title: "Accounts",
};

export default function AccountsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`Accounts · As of ${formatCalendarDate(SAMPLE_SUMMARY.asOfDate)}`}
        title="Accounts & Opening Balances"
        description="View active INR bank accounts, physical cash, and stored-value cards alongside opening balances and paired internal transfers."
        actions={
          <>
            <TransferPreviewDialog />
            <Button variant="outline" size="sm" disabled className="min-h-11">
              Add account (Preview only)
            </Button>
          </>
        }
      />
      <AccountsWorkspace />
    </div>
  );
}
