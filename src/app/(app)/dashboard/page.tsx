import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CashFlowSvgChart } from "@/components/charts/cash-flow-chart";
import { PageHeader } from "@/components/layout/page-header";
import { BudgetStatusBadge } from "@/components/shared/budget-status-badge";
import { CurrencyAmount } from "@/components/shared/currency-amount";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  getOccurrenceDueStatus,
  getSortedUpcomingCommitments,
  PAYMENT_METHOD_LABELS,
  SAMPLE_AS_OF_DATE,
  SAMPLE_BUDGETS,
  SAMPLE_CASH_FLOW_SERIES,
  SAMPLE_SUMMARY,
  SAMPLE_TRANSACTIONS,
} from "@/features/demo-data/sample-ledger";
import { classifyBudgetUtilization } from "@/lib/formatting/currency";
import { formatCalendarDate } from "@/lib/formatting/date";

export const metadata: Metadata = {
  title: "Overview",
};

export default function DashboardPage() {
  const recentTransactions = SAMPLE_TRANSACTIONS.slice(0, 6);
  const upcomingCommitments = getSortedUpcomingCommitments();
  const formattedAsOf = formatCalendarDate(SAMPLE_SUMMARY.asOfDate);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`Overview · ${SAMPLE_SUMMARY.periodLabel}`}
        title="Financial Overview"
        description={`Balances across 3 active INR accounts on ${formattedAsOf} (${SAMPLE_SUMMARY.periodShortLabel}). Internal transfers stay separate from income and expenses.`}
        actions={
          <>
            <Button size="sm" asChild className="min-h-11">
              <Link href="/transactions">View transactions</Link>
            </Button>
            <Button variant="outline" size="sm" disabled className="min-h-11">
              Add transaction (Preview only)
            </Button>
          </>
        }
      />

      {/* Balanced 2x2 tablet / 4-column desktop summary grid (no stranded half-row tile at 836px) */}
      <section
        aria-label="Financial summary metrics"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <Card className="border-[var(--border-strong)]">
          <CardHeader className="pb-2">
            <span className="text-xs font-medium text-[var(--label-accent)]">
              Balance on {formattedAsOf}
            </span>
            <div className="mt-1 text-2xl leading-none font-semibold sm:text-3xl">
              <CurrencyAmount amount={SAMPLE_SUMMARY.closingTrackedBalance} />
            </div>
          </CardHeader>
          <CardContent className="space-y-1.5 text-xs text-[var(--muted-foreground)]">
            <div className="flex items-center justify-between gap-2 text-[var(--foreground)]">
              <span className="font-medium">Available after goals</span>
              <CurrencyAmount
                amount={SAMPLE_SUMMARY.unallocatedTrackedCash}
                className="font-semibold"
              />
            </div>
            <div className="flex items-center justify-between gap-2">
              <span>Set aside for goals</span>
              <CurrencyAmount amount={SAMPLE_SUMMARY.reservedForGoals} />
            </div>
            <div className="flex items-center justify-between gap-2 border-t border-[var(--border)] pt-1.5">
              <span>01 Dec opening balance</span>
              <CurrencyAmount amount={SAMPLE_SUMMARY.decemberOpeningBalance} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <span className="text-xs font-medium text-[var(--label-accent)]">
              Net cash flow ({SAMPLE_SUMMARY.periodLabel})
            </span>
            <div className="mt-1.5 text-2xl font-semibold">
              <CurrencyAmount amount={SAMPLE_SUMMARY.decemberNetCashFlow} variant="signed" />
            </div>
          </CardHeader>
          <CardContent className="text-xs text-[var(--muted-foreground)]">
            {SAMPLE_SUMMARY.periodShortLabel} ({SAMPLE_SUMMARY.decemberSavingsRateSoFarLabel} saved
            so far). Excludes {"\u20B97,000.00"} in internal transfers.
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <span className="text-xs font-medium text-[var(--label-accent)]">
              Income ({SAMPLE_SUMMARY.periodLabel})
            </span>
            <div className="mt-1.5 text-2xl font-semibold">
              <CurrencyAmount
                amount={SAMPLE_SUMMARY.decemberIncome}
                variant="income"
                showDirectionIcon
              />
            </div>
          </CardHeader>
          <CardContent className="text-xs text-[var(--muted-foreground)]">
            2 recorded credits in HDFC Savings (salary transfer and workshop UPI credit).
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <span className="text-xs font-medium text-[var(--label-accent)]">
              Expenses ({SAMPLE_SUMMARY.periodLabel})
            </span>
            <div className="mt-1.5 text-2xl font-semibold">
              <CurrencyAmount
                amount={SAMPLE_SUMMARY.decemberExpense}
                variant="expense"
                showDirectionIcon
              />
            </div>
          </CardHeader>
          <CardContent className="space-y-1 text-xs text-[var(--muted-foreground)]">
            <div className="flex items-center justify-between gap-2">
              <span>In budgeted categories</span>
              <CurrencyAmount amount={SAMPLE_SUMMARY.decemberBudgetedExpense} />
            </div>
            <div className="flex items-center justify-between gap-2">
              <span>Outside budgets</span>
              <CurrencyAmount amount={SAMPLE_SUMMARY.decemberUnbudgetedExpense} />
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Priority decisions: Monthly budget warnings + Next scheduled payments */}
      <section className="grid gap-6 xl:grid-cols-12">
        <Card className="min-w-0 xl:col-span-7">
          <CardHeader className="flex flex-row items-start justify-between gap-3">
            <div className="space-y-1">
              <CardTitle>Monthly Budgets ({SAMPLE_SUMMARY.periodLabel})</CardTitle>
              <CardDescription>
                {"\u20B939,300.00"} spent across {"\u20B944,000.00"} in limits so far, plus{" "}
                {"\u20B914,500.00"} outside budgeted categories.
              </CardDescription>
            </div>
            <Button variant="outline" size="sm" asChild className="min-h-11 shrink-0">
              <Link href="/budgets">
                <span>Budgets</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {SAMPLE_BUDGETS.map((budget) => {
              const info = classifyBudgetUtilization(
                budget.spentAmount,
                budget.limitAmount,
                budget.category,
              );
              return (
                <div key={budget.id} className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-[var(--foreground)]">{budget.category}</span>
                    <BudgetStatusBadge status={info.status} isAtExactLimit={info.isAtExactLimit} />
                  </div>
                  <Progress
                    value={info.clampedBarPercent}
                    status={info.status}
                    aria-label={info.accessibleSummary}
                    aria-valuetext={`${info.utilizationLabel} used, ${info.varianceLabel}`}
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--muted-foreground)]">
                    <span>
                      <CurrencyAmount amount={budget.spentAmount} /> of{" "}
                      <CurrencyAmount amount={budget.limitAmount} /> ({info.utilizationLabel})
                    </span>
                    <span
                      className={
                        info.status === "EXCEEDED"
                          ? "font-mono font-semibold text-[var(--negative)]"
                          : "font-mono text-[var(--foreground)]"
                      }
                    >
                      {info.varianceLabel}
                    </span>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        <Card className="min-w-0 xl:col-span-5">
          <CardHeader className="flex flex-row items-start justify-between gap-3">
            <div className="min-w-0 space-y-1">
              <CardTitle>Next Scheduled Payments</CardTitle>
              <CardDescription>
                Sorted by due date from {formattedAsOf}. Pending items are not included in recorded
                balances.
              </CardDescription>
            </div>
            <Button variant="outline" size="sm" asChild className="min-h-11 shrink-0">
              <Link href="/recurring">
                <span>Recurring</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {upcomingCommitments.map((item) => {
              const dueStatus = getOccurrenceDueStatus(
                item.nextDueDate,
                SAMPLE_AS_OF_DATE,
                item.resolution,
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
                <div
                  key={item.id}
                  className="flex flex-wrap items-start justify-between gap-2 rounded-md border border-[var(--border)] bg-[var(--muted)]/45 p-3"
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <p className="truncate text-sm font-medium text-[var(--foreground)]">
                      {item.title}
                    </p>
                    <p className="text-xs break-words text-[var(--muted-foreground)]">
                      Due {formatCalendarDate(item.nextDueDate)} · {item.cadenceLabel}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-1">
                    <CurrencyAmount
                      amount={item.amount}
                      variant={item.direction === "INCOME" ? "income" : "expense"}
                      className="text-sm font-medium"
                    />
                    <Badge variant={badgeVariant}>{dueStatus.label}</Badge>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </section>

      {/* Cash-flow chart + Recent transactions */}
      <section className="grid gap-6 xl:grid-cols-12">
        <div className="min-w-0 xl:col-span-7">
          <CashFlowSvgChart
            title="Cash Flow History & January 2027 Estimate"
            description="Recorded monthly inflows and outflows from Jul 2026 through 1–20 Dec 2026 (so far), plus an illustrative 1–31 Jan 2027 estimate."
            series={SAMPLE_CASH_FLOW_SERIES}
          />
        </div>

        <Card className="min-w-0 xl:col-span-5">
          <CardHeader className="flex flex-row items-start justify-between gap-3">
            <div className="space-y-1">
              <CardTitle>Recent Transactions</CardTitle>
              <CardDescription>
                Latest recorded entries through {formattedAsOf} with account and payment method.
              </CardDescription>
            </div>
            <Button variant="outline" size="sm" asChild className="min-h-11 shrink-0">
              <Link href="/transactions">
                <span>Transactions</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="px-0 pb-2">
            <ul className="divide-y divide-[var(--border)] px-5 md:hidden">
              {recentTransactions.map((tx) => (
                <li key={tx.id} className="flex items-start justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-[var(--foreground)]">
                      {tx.title}
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--muted-foreground)]">
                      {formatCalendarDate(tx.date, "short")} · {tx.category} ·{" "}
                      {PAYMENT_METHOD_LABELS[tx.paymentMethod]}
                    </p>
                  </div>
                  <CurrencyAmount
                    amount={tx.amount}
                    variant={tx.direction === "INCOME" ? "income" : "expense"}
                    showDirectionIcon
                    className="shrink-0 text-sm font-medium"
                  />
                </li>
              ))}
            </ul>

            <div className="hidden md:block">
              <Table containerLabel="Recent transactions">
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Account &amp; payment method</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentTransactions.map((tx) => (
                    <TableRow key={tx.id}>
                      <TableCell className="font-mono text-xs whitespace-nowrap text-[var(--muted-foreground)]">
                        {formatCalendarDate(tx.date, "short")}
                      </TableCell>
                      <TableCell>
                        <div className="font-medium text-[var(--foreground)]">{tx.title}</div>
                        <div className="text-xs text-[var(--muted-foreground)]">{tx.category}</div>
                      </TableCell>
                      <TableCell className="text-xs text-[var(--muted-foreground)]">
                        <div>{tx.accountName}</div>
                        <div>{PAYMENT_METHOD_LABELS[tx.paymentMethod]}</div>
                      </TableCell>
                      <TableCell className="text-right">
                        <CurrencyAmount
                          amount={tx.amount}
                          variant={tx.direction === "INCOME" ? "income" : "expense"}
                          showDirectionIcon
                          className="font-medium"
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
