import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { CurrencyAmount } from "@/components/shared/currency-amount";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  getOccurrenceDueStatus,
  getSortedUpcomingCommitments,
  PAYMENT_METHOD_LABELS,
  SAMPLE_AS_OF_DATE,
  SAMPLE_SUMMARY,
} from "@/features/demo-data/sample-ledger";
import { formatCalendarDate } from "@/lib/formatting/date";

export const metadata: Metadata = {
  title: "Recurring",
};

export default function RecurringPreviewPage() {
  const sortedSchedules = getSortedUpcomingCommitments();
  const formattedAsOf = formatCalendarDate(SAMPLE_AS_OF_DATE);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Planning · Preview"
        title="Recurring Commitments"
        description={`Sorted by upcoming due date from ${formattedAsOf} (${SAMPLE_SUMMARY.timezone}). Pending occurrences remain outside recorded balances until due and confirmed.`}
        actions={
          <Button variant="outline" size="sm" disabled className="min-h-11">
            New schedule (Coming soon)
          </Button>
        }
      />

      <Card className="border-[var(--border-strong)]">
        <CardHeader className="pb-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle className="text-sm">Month-End Due Date Rule</CardTitle>
            <Badge variant="accent">Preview only</Badge>
          </div>
        </CardHeader>
        <CardContent className="text-xs leading-relaxed text-[var(--muted-foreground)]">
          Schedules anchored to day 29, 30, or 31 adjust to the last day of shorter months (such as
          28 Feb) and return to the original day in longer months. Future items stay excluded from
          your recorded {"\u20B91,51,900.00"} balance on {formattedAsOf}.
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        {sortedSchedules.map((rule) => {
          const dueStatus = getOccurrenceDueStatus(
            rule.nextDueDate,
            SAMPLE_AS_OF_DATE,
            rule.resolution,
          );
          const badgeVariant =
            dueStatus.code === "OVERDUE"
              ? "negative"
              : dueStatus.code === "DUE_TODAY"
                ? "warning"
                : dueStatus.code === "CONFIRMED"
                  ? "positive"
                  : "secondary";

          return (
            <Card key={rule.id}>
              <CardHeader className="space-y-1.5 pb-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="outline">{rule.cadenceLabel}</Badge>
                  <Badge variant={badgeVariant}>{dueStatus.label}</Badge>
                </div>
                <CardTitle className="pt-1 text-base">{rule.title}</CardTitle>
                <CardDescription>
                  {rule.category} · {rule.accountName} ({PAYMENT_METHOD_LABELS[rule.paymentMethod]})
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-xs">
                <div className="flex items-center justify-between border-b border-[var(--border)] pb-2.5">
                  <span className="text-[var(--muted-foreground)]">Scheduled amount</span>
                  <CurrencyAmount
                    amount={rule.amount}
                    variant={rule.direction === "INCOME" ? "income" : "expense"}
                    showDirectionIcon
                    className="text-sm font-semibold"
                  />
                </div>
                <div className="flex items-center justify-between border-b border-[var(--border)] pb-2.5">
                  <span className="text-[var(--muted-foreground)]">Next due date</span>
                  <span className="font-mono font-medium text-[var(--foreground)]">
                    {formatCalendarDate(rule.nextDueDate)}
                  </span>
                </div>
                <p className="text-[var(--muted-foreground)]">{rule.anchorDayNote}</p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <Button variant="outline" size="sm" disabled className="min-h-11 sm:min-h-9">
                    Confirm when due (Coming soon)
                  </Button>
                  <Button variant="ghost" size="sm" disabled className="min-h-11 sm:min-h-9">
                    Skip once (Coming soon)
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
