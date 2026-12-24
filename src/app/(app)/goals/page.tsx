import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { CurrencyAmount } from "@/components/shared/currency-amount";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { SAMPLE_GOALS, SAMPLE_SUMMARY } from "@/features/demo-data/sample-ledger";
import { exactPaiseFromDecimal } from "@/lib/formatting/currency";
import { formatCalendarDate } from "@/lib/formatting/date";

export const metadata: Metadata = {
  title: "Savings Goals",
};

export default function GoalsPreviewPage() {
  const formattedAsOf = formatCalendarDate(SAMPLE_SUMMARY.asOfDate);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`Planning · As of ${formattedAsOf}`}
        title="Savings Goals"
        description="Set aside part of your existing INR balance for upcoming goals without creating separate cash or counting reservations as spending."
        actions={
          <Button variant="outline" size="sm" disabled className="min-h-11">
            Create goal (Coming soon)
          </Button>
        }
      />

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <span className="text-xs font-medium text-[var(--label-accent)]">
              Balance on {formattedAsOf}
            </span>
            <div className="mt-1 text-2xl font-semibold">
              <CurrencyAmount amount={SAMPLE_SUMMARY.closingTrackedBalance} />
            </div>
          </CardHeader>
          <CardContent className="text-xs text-[var(--muted-foreground)]">
            Combined balance across all 3 active INR accounts.
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <span className="text-xs font-medium text-[var(--label-accent)]">
              Set Aside for Goals
            </span>
            <div className="mt-1 text-2xl font-semibold">
              <CurrencyAmount amount={SAMPLE_SUMMARY.reservedForGoals} />
            </div>
          </CardHeader>
          <CardContent className="text-xs text-[var(--muted-foreground)]">
            Earmarked across 2 goals (not counted as spending).
          </CardContent>
        </Card>

        <Card className="border-[var(--border-strong)]">
          <CardHeader className="pb-2">
            <span className="text-xs font-medium text-[var(--label-accent)]">
              Available After Goals
            </span>
            <div className="mt-1 text-2xl font-semibold">
              <CurrencyAmount amount={SAMPLE_SUMMARY.unallocatedTrackedCash} />
            </div>
          </CardHeader>
          <CardContent className="text-xs text-[var(--muted-foreground)]">
            Unallocated cash after deducting {"\u20B935,000.00"} set aside for goals once.
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {SAMPLE_GOALS.map((goal) => {
          const reserved = Number(exactPaiseFromDecimal(goal.reservedAmount));
          const target = Number(exactPaiseFromDecimal(goal.targetAmount));
          const pct = Math.round((reserved / target) * 1000) / 10;

          return (
            <Card key={goal.id}>
              <CardHeader className="space-y-1.5 pb-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <CardTitle>{goal.name}</CardTitle>
                  <Badge variant="accent">Preview only</Badge>
                </div>
                <CardDescription>
                  Target date {formatCalendarDate(goal.targetDate)} · Held in{" "}
                  {goal.linkedAccountName}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-xs">
                <Progress
                  value={pct}
                  status="ON_TRACK"
                  aria-label={`${goal.name}: ${pct}% set aside`}
                />
                <div className="flex items-center justify-between">
                  <span className="text-[var(--muted-foreground)]">
                    Set aside{" "}
                    <CurrencyAmount amount={goal.reservedAmount} className="font-medium" /> of{" "}
                    <CurrencyAmount amount={goal.targetAmount} />
                  </span>
                  <span className="font-mono font-medium">{pct}%</span>
                </div>
                <div className="flex items-center justify-between border-t border-[var(--border)] pt-2.5">
                  <span className="text-[var(--muted-foreground)]">Remaining to target</span>
                  <CurrencyAmount amount={goal.remainingTargetAmount} className="font-medium" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[var(--muted-foreground)]">Illustrative monthly pace</span>
                  <CurrencyAmount amount={goal.monthlyPaceAmount} />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
