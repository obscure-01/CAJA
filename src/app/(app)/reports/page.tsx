import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { CurrencyAmount } from "@/components/shared/currency-amount";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  getActiveSampleAccounts,
  getArchivedSampleAccounts,
  SAMPLE_SUMMARY,
} from "@/features/demo-data/sample-ledger";
import { formatCalendarDate } from "@/lib/formatting/date";

export const metadata: Metadata = {
  title: "Reports",
};

export default function ReportsPreviewPage() {
  const activeAccounts = getActiveSampleAccounts();
  const archivedAccounts = getArchivedSampleAccounts();
  const formattedAsOf = formatCalendarDate(SAMPLE_SUMMARY.asOfDate);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`Data & Settings · ${SAMPLE_SUMMARY.periodLabel}`}
        title="Reports & Statement Summary"
        description="Review active-account INR totals for December so far (1–20 Dec 2026) and preview planned CSV and PDF exports."
        actions={
          <>
            <Button variant="outline" size="sm" disabled className="min-h-11">
              Download CSV (Coming soon)
            </Button>
            <Button variant="outline" size="sm" disabled className="min-h-11">
              Download PDF (Coming soon)
            </Button>
          </>
        }
      />

      <Card className="border-[var(--border-strong)]">
        <CardHeader className="border-b border-[var(--border)]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-[var(--label-accent)]">
                Statement Preview · {SAMPLE_SUMMARY.periodLabel} ({SAMPLE_SUMMARY.periodShortLabel})
              </p>
              <CardTitle className="mt-1 text-lg">
                INR Financial Summary ({SAMPLE_SUMMARY.currency})
              </CardTitle>
            </div>
            <Badge variant="accent">Preview only</Badge>
          </div>
          <CardDescription>
            Scope: Active accounts ({activeAccounts.length}) · Balance as of {formattedAsOf} ·
            Timezone: {SAMPLE_SUMMARY.timezone}
          </CardDescription>
        </CardHeader>

        <CardContent className="grid gap-6 pt-5 md:grid-cols-2">
          <div className="space-y-2.5 text-xs">
            <h2 className="text-xs font-semibold text-[var(--label-accent)]">
              Period Reconciliation ({SAMPLE_SUMMARY.periodLabel})
            </h2>
            <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] pb-2">
              <span className="text-[var(--muted-foreground)]">01 Dec 2026 opening balance</span>
              <CurrencyAmount amount={SAMPLE_SUMMARY.decemberOpeningBalance} />
            </div>
            <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] pb-2">
              <span className="text-[var(--muted-foreground)]">
                Recorded income ({SAMPLE_SUMMARY.periodShortLabel})
              </span>
              <CurrencyAmount amount={SAMPLE_SUMMARY.decemberIncome} variant="income" />
            </div>
            <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] pb-2">
              <span className="text-[var(--muted-foreground)]">
                Recorded expenses ({"\u20B939,300"} budgeted + {"\u20B914,500"} unbudgeted)
              </span>
              <CurrencyAmount amount={SAMPLE_SUMMARY.decemberExpense} variant="expense" />
            </div>
            <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] pb-2">
              <span className="text-[var(--muted-foreground)]">
                Net cash flow ({SAMPLE_SUMMARY.periodShortLabel})
              </span>
              <CurrencyAmount amount={SAMPLE_SUMMARY.decemberNetCashFlow} variant="signed" />
            </div>
            <div className="flex items-center justify-between gap-2 pt-1 text-sm font-semibold">
              <span>Balance on {formattedAsOf}</span>
              <CurrencyAmount amount={SAMPLE_SUMMARY.closingTrackedBalance} />
            </div>
          </div>

          <div className="space-y-5">
            <section
              data-testid="reports-active-accounts"
              aria-label="Active account balances"
              className="space-y-2.5 text-xs"
            >
              <h2 className="text-xs font-semibold text-[var(--label-accent)]">
                Active Account Balances ({formattedAsOf})
              </h2>
              {activeAccounts.map((account) => (
                <div
                  key={account.id}
                  className="flex items-center justify-between gap-2 border-b border-[var(--border)] pb-2 last:border-0"
                >
                  <span className="font-medium text-[var(--foreground)]">{account.name}</span>
                  <CurrencyAmount amount={account.currentTrackedBalance} />
                </div>
              ))}
            </section>

            {archivedAccounts.length > 0 ? (
              <section
                data-testid="reports-archived-accounts"
                aria-label="Historical archived accounts"
                className="space-y-2 rounded-md border border-[var(--border)] bg-[var(--muted)]/50 p-3 text-xs"
              >
                <h2 className="font-semibold text-[var(--foreground)]">
                  Historical Archived Accounts (Excluded from active totals)
                </h2>
                {archivedAccounts.map((account) => (
                  <div key={account.id} className="flex items-center justify-between gap-2">
                    <span className="text-[var(--muted-foreground)]">
                      {account.name} (Closed at {"\u20B90.00"})
                    </span>
                    <CurrencyAmount amount={account.currentTrackedBalance} />
                  </div>
                ))}
              </section>
            ) : null}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
