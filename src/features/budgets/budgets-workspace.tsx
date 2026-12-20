"use client";

import * as React from "react";
import { BudgetStatusBadge } from "@/components/shared/budget-status-badge";
import { CurrencyAmount } from "@/components/shared/currency-amount";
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
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  SAMPLE_BUDGETS,
  SAMPLE_SUMMARY,
  SAMPLE_UNBUDGETED_CATEGORIES,
} from "@/features/demo-data/sample-ledger";
import { classifyBudgetUtilization } from "@/lib/formatting/currency";

type BudgetFilter = "all" | "attention";

export function BudgetsWorkspace() {
  const [filter, setFilter] = React.useState<BudgetFilter>("all");

  const enrichedBudgets = React.useMemo(
    () =>
      SAMPLE_BUDGETS.map((budget) => ({
        ...budget,
        computed: classifyBudgetUtilization(
          budget.spentAmount,
          budget.limitAmount,
          budget.category,
        ),
      })),
    [],
  );

  const visibleBudgets =
    filter === "attention"
      ? enrichedBudgets.filter((b) => b.computed.status !== "ON_TRACK")
      : enrichedBudgets;

  const attentionCount = enrichedBudgets.filter((b) => b.computed.status !== "ON_TRACK").length;

  return (
    <div className="space-y-6">
      {/* Balanced 2x2 tablet / 4-column desktop reconciliation strip */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card className="border-[var(--border-strong)]">
          <CardHeader className="pb-2">
            <span className="text-xs font-medium text-[var(--label-accent)]">
              Monthly Budget Limits
            </span>
            <div className="mt-1 text-2xl font-semibold">
              <CurrencyAmount amount={SAMPLE_SUMMARY.decemberTotalBudgetLimit} />
            </div>
          </CardHeader>
          <CardContent className="text-xs text-[var(--muted-foreground)]">
            Combined limit across 4 budgeted December categories.
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <span className="text-xs font-medium text-[var(--label-accent)]">
              Spent in Budgeted Categories
            </span>
            <div className="mt-1 text-2xl font-semibold">
              <CurrencyAmount amount={SAMPLE_SUMMARY.decemberBudgetedExpense} />
            </div>
          </CardHeader>
          <CardContent className="text-xs text-[var(--muted-foreground)]">
            {SAMPLE_SUMMARY.periodLabel} (89.3% of {"\u20B944,000.00"} combined limits so far).
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <span className="text-xs font-medium text-[var(--label-accent)]">
              Spent Outside Budgets
            </span>
            <div className="mt-1 text-2xl font-semibold">
              <CurrencyAmount amount={SAMPLE_SUMMARY.decemberUnbudgetedExpense} />
            </div>
          </CardHeader>
          <CardContent className="text-xs text-[var(--muted-foreground)]">
            Education &amp; Books ({"\u20B99,000.00"}) and Health &amp; Medical ({"\u20B95,500.00"}
            ).
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <span className="text-xs font-medium text-[var(--label-accent)]">
              Total Expenses ({SAMPLE_SUMMARY.periodLabel})
            </span>
            <div className="mt-1 text-2xl font-semibold">
              <CurrencyAmount
                amount={SAMPLE_SUMMARY.decemberExpense}
                variant="expense"
                showDirectionIcon
              />
            </div>
          </CardHeader>
          <CardContent className="text-xs text-[var(--muted-foreground)]">
            {"\u20B939,300.00"} budgeted + {"\u20B914,500.00"} unbudgeted. Excludes transfers.
          </CardContent>
        </Card>
      </div>

      {/* Filter Tabs & exact threshold legend */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Tabs value={filter} onValueChange={(v) => setFilter(v as BudgetFilter)}>
          <TabsList>
            <TabsTrigger value="all">
              All budgeted categories ({enrichedBudgets.length})
            </TabsTrigger>
            <TabsTrigger value="attention">Needs attention ({attentionCount})</TabsTrigger>
          </TabsList>
        </Tabs>
        <p className="text-xs text-[var(--muted-foreground)]">
          Below 80%: On track · 80%–99.9%: Near limit · 100%: At limit · Above 100%: Exceeded
        </p>
      </div>

      {/* Category Budget Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        {visibleBudgets.map((budget) => {
          const {
            status,
            isAtExactLimit,
            utilizationLabel,
            clampedBarPercent,
            varianceLabel,
            accessibleSummary,
          } = budget.computed;

          return (
            <Card key={budget.id}>
              <CardHeader className="space-y-1.5 pb-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <CardTitle>{budget.category}</CardTitle>
                  <BudgetStatusBadge status={status} isAtExactLimit={isAtExactLimit} />
                </div>
                <CardDescription>
                  Recorded {budget.periodLabel} against December monthly limit
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Progress
                  value={clampedBarPercent}
                  status={status}
                  aria-label={accessibleSummary}
                  aria-valuetext={`${utilizationLabel} used, ${varianceLabel}`}
                />
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="text-[var(--muted-foreground)]">
                    Spent <CurrencyAmount amount={budget.spentAmount} className="font-medium" /> of{" "}
                    <CurrencyAmount amount={budget.limitAmount} />
                  </span>
                  <span className="font-mono font-medium text-[var(--foreground)]">
                    {utilizationLabel}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-[var(--border)] pt-2.5 text-xs">
                  <span className="text-[var(--muted-foreground)]">
                    {status === "EXCEEDED"
                      ? "Over-budget amount"
                      : isAtExactLimit
                        ? "Limit status"
                        : "Remaining allowance"}
                  </span>
                  <span
                    className={
                      status === "EXCEEDED"
                        ? "font-mono font-semibold text-[var(--negative)]"
                        : "font-mono font-semibold text-[var(--foreground)]"
                    }
                  >
                    {varianceLabel}
                  </span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Unbudgeted Expenses Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>Expenses Outside Monthly Budgets ({SAMPLE_SUMMARY.periodLabel})</CardTitle>
          <CardDescription>
            Categories without a monthly cap remain visible so budgeted and unbudgeted spending
            always add up to {"\u20B953,800.00"}.
          </CardDescription>
        </CardHeader>
        <CardContent className="px-0 pb-2">
          <Table containerLabel="Expenses outside monthly budgets">
            <TableHeader>
              <TableRow>
                <TableHead>Category</TableHead>
                <TableHead>Recorded entries</TableHead>
                <TableHead className="text-right">Spent ({SAMPLE_SUMMARY.periodLabel})</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {SAMPLE_UNBUDGETED_CATEGORIES.map((row) => (
                <TableRow key={row.category}>
                  <TableCell className="font-medium text-[var(--foreground)]">
                    {row.category}
                  </TableCell>
                  <TableCell className="text-xs text-[var(--muted-foreground)]">
                    {row.entries} {row.entries === 1 ? "entry" : "entries"}
                  </TableCell>
                  <TableCell className="text-right">
                    <CurrencyAmount amount={row.spentAmount} variant="expense" />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
