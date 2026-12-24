import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { CurrencyAmount } from "@/components/shared/currency-amount";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { SAMPLE_CATEGORY_SHARES, SAMPLE_SUMMARY } from "@/features/demo-data/sample-ledger";

export const metadata: Metadata = {
  title: "Insights",
};

export default function InsightsPreviewPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`Planning · ${SAMPLE_SUMMARY.periodLabel}`}
        title="Spending Insights"
        description="Deterministic spending shares and savings-rate summaries for December so far (1–20 Dec 2026), keeping partial-month figures distinct from full completed months."
      />

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-[var(--border-strong)]">
          <CardHeader className="pb-2">
            <span className="text-xs font-medium text-[var(--label-accent)]">
              Savings Rate So Far ({SAMPLE_SUMMARY.periodLabel})
            </span>
            <p className="mt-1 font-mono text-2xl font-semibold text-[var(--positive)]">
              {SAMPLE_SUMMARY.decemberSavingsRateSoFarLabel}
            </p>
          </CardHeader>
          <CardContent className="text-xs text-[var(--muted-foreground)]">
            Based on {SAMPLE_SUMMARY.periodShortLabel}: income{" "}
            <CurrencyAmount amount={SAMPLE_SUMMARY.decemberIncome} /> minus expenses{" "}
            <CurrencyAmount amount={SAMPLE_SUMMARY.decemberExpense} />. Final full-month rate may
            change after 20 Dec.
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <span className="text-xs font-medium text-[var(--label-accent)]">
              Full-Month Reference (1–30 Nov 2026)
            </span>
            <div className="mt-1 text-2xl font-semibold">
              <CurrencyAmount amount={SAMPLE_SUMMARY.novemberFullMonthExpenseReference} />
            </div>
          </CardHeader>
          <CardContent className="text-xs text-[var(--muted-foreground)]">
            Full November expenses for context alongside {"\u20B953,800.00"} spent in{" "}
            {SAMPLE_SUMMARY.periodLabel}. Month-end variance awaits full December records.
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-medium text-[var(--label-accent)]">
                Unusual-Spend Check
              </span>
              <Badge variant="outline">Insufficient history</Badge>
            </div>
          </CardHeader>
          <CardContent className="text-xs leading-relaxed text-[var(--muted-foreground)]">
            Requires at least 5 comparable full-month observations per category before flagging an
            expense as unusually high.
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-2">
          <div className="space-y-1">
            <CardTitle>
              Category Breakdown · {SAMPLE_SUMMARY.periodLabel} ({"\u20B953,800.00"} so far)
            </CardTitle>
            <CardDescription>
              Includes both monthly budget categories ({"\u20B939,300.00"}) and spending outside
              monthly budgets ({"\u20B914,500.00"}).
            </CardDescription>
          </div>
          <Badge variant="accent">Preview only</Badge>
        </CardHeader>
        <CardContent className="px-0 pb-2">
          <Table containerLabel="December category breakdown">
            <TableHeader>
              <TableRow>
                <TableHead>Category</TableHead>
                <TableHead>Budget scope</TableHead>
                <TableHead className="text-right">
                  Share ({SAMPLE_SUMMARY.periodShortLabel})
                </TableHead>
                <TableHead className="text-right">Spent ({SAMPLE_SUMMARY.periodLabel})</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {SAMPLE_CATEGORY_SHARES.map((row) => (
                <TableRow key={row.category}>
                  <TableCell className="font-medium">{row.category}</TableCell>
                  <TableCell className="text-xs text-[var(--muted-foreground)]">
                    {row.scopeLabel}
                  </TableCell>
                  <TableCell className="text-right font-mono text-xs">{row.shareLabel}</TableCell>
                  <TableCell className="text-right">
                    <CurrencyAmount amount={row.amount} variant="expense" />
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
