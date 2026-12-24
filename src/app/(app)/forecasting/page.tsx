import type { Metadata } from "next";
import { CashFlowSvgChart } from "@/components/charts/cash-flow-chart";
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
import {
  SAMPLE_CASH_FLOW_SERIES,
  SAMPLE_JANUARY_PROJECTION,
  SAMPLE_SUMMARY,
} from "@/features/demo-data/sample-ledger";
import { formatCalendarDate } from "@/lib/formatting/date";

export const metadata: Metadata = {
  title: "Forecasting",
};

export default function ForecastingPreviewPage() {
  const formattedAsOf = formatCalendarDate(SAMPLE_SUMMARY.asOfDate);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`Planning · Preview (${SAMPLE_JANUARY_PROJECTION.windowLabel})`}
        title="Cash-Flow Forecast (January 2027 Example)"
        description="An illustrative full-month January 2027 projection combining your recorded balance on 20 Dec 2026, active recurring schedules, and explicit income and spending assumptions."
      />

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-[var(--border-strong)]">
          <CardHeader className="pb-2">
            <span className="text-xs font-medium text-[var(--label-accent)]">
              Assumed 01 Jan 2027 Opening
            </span>
            <div className="mt-1 text-2xl font-semibold">
              <CurrencyAmount amount={SAMPLE_JANUARY_PROJECTION.assumedOpeningBalance} />
            </div>
          </CardHeader>
          <CardContent className="text-xs text-[var(--muted-foreground)]">
            Uses recorded {formattedAsOf} balance unchanged. Pending 31 Dec 2026 bill (
            <CurrencyAmount amount={SAMPLE_JANUARY_PROJECTION.excludedPendingDec31BillAmount} />) is
            excluded until confirmed and never posted to the ledger.
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <span className="text-xs font-medium text-[var(--label-accent)]">
              Illustrative Jan Net Flow ({SAMPLE_JANUARY_PROJECTION.windowLabel})
            </span>
            <div className="mt-1 text-2xl font-semibold">
              <CurrencyAmount
                amount={SAMPLE_JANUARY_PROJECTION.projectedNetCashFlow}
                variant="signed"
              />
            </div>
          </CardHeader>
          <CardContent className="text-xs text-[var(--muted-foreground)]">
            Projected inflows (
            <CurrencyAmount amount={SAMPLE_JANUARY_PROJECTION.totalProjectedInflow} />) minus
            projected outflows (
            <CurrencyAmount amount={SAMPLE_JANUARY_PROJECTION.totalProjectedOutflow} />
            ).
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-medium text-[var(--label-accent)]">
                Projected 31 Jan Closing
              </span>
              <Badge variant="accent">Illustrative</Badge>
            </div>
            <div className="mt-1 text-2xl font-semibold">
              <CurrencyAmount amount={SAMPLE_JANUARY_PROJECTION.projectedClosingBalance} />
            </div>
          </CardHeader>
          <CardContent className="text-xs text-[var(--muted-foreground)]">
            Monthly summary only—daily end-of-day balance projections are not calculated in this
            demo.
          </CardContent>
        </Card>
      </div>

      {/* Explicit January 2027 Breakdown */}
      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle>How the {SAMPLE_JANUARY_PROJECTION.windowLabel} Estimate Is Built</CardTitle>
            <Badge variant="accent">Preview only</Badge>
          </div>
          <CardDescription>
            Confirmed recurring rules are listed separately from illustrative estimates so nothing
            is overstated as a guaranteed payment.
          </CardDescription>
        </CardHeader>
        <CardContent className="px-0 pb-2">
          <Table containerLabel="January 2027 forecast breakdown">
            <TableHeader>
              <TableRow>
                <TableHead>Component</TableHead>
                <TableHead>Basis</TableHead>
                <TableHead className="text-right">Amount (INR)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">Assumed 01 Jan 2027 opening balance</TableCell>
                <TableCell className="text-xs text-[var(--muted-foreground)]">
                  Recorded {formattedAsOf} balance carried forward unchanged; excludes pending 31
                  Dec 2026 ₹3,000.00 utility bill
                </TableCell>
                <TableCell className="text-right">
                  <CurrencyAmount amount={SAMPLE_JANUARY_PROJECTION.assumedOpeningBalance} />
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">
                  Scheduled monthly salary (01 Jan 2027)
                </TableCell>
                <TableCell className="text-xs text-[var(--muted-foreground)]">
                  Confirmed active recurring income rule
                </TableCell>
                <TableCell className="text-right">
                  <CurrencyAmount
                    amount={SAMPLE_JANUARY_PROJECTION.scheduledSalaryInflow}
                    variant="income"
                  />
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Illustrative side-income estimate</TableCell>
                <TableCell className="text-xs text-[var(--muted-foreground)]">
                  Placeholder planning estimate only (December&apos;s one-off ₹7,000.00 workshop is
                  not scheduled for January)
                </TableCell>
                <TableCell className="text-right">
                  <CurrencyAmount
                    amount={SAMPLE_JANUARY_PROJECTION.estimatedSideInflow}
                    variant="income"
                  />
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Scheduled recurring bills</TableCell>
                <TableCell className="text-xs text-[var(--muted-foreground)]">
                  Rent (₹17,000.00) + Broadband (₹1,350.00) + Month-end utility &amp; cloud
                  (₹3,000.00)
                </TableCell>
                <TableCell className="text-right">
                  <CurrencyAmount
                    amount={SAMPLE_JANUARY_PROJECTION.scheduledBillsOutflow}
                    variant="expense"
                  />
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Illustrative everyday spending</TableCell>
                <TableCell className="text-xs text-[var(--muted-foreground)]">
                  Estimated variable groceries, transit, and discretionary expenses
                </TableCell>
                <TableCell className="text-right">
                  <CurrencyAmount
                    amount={SAMPLE_JANUARY_PROJECTION.estimatedVariableOutflow}
                    variant="expense"
                  />
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-semibold">
                  Illustrative net cash flow ({SAMPLE_JANUARY_PROJECTION.windowLabel})
                </TableCell>
                <TableCell className="text-xs text-[var(--muted-foreground)]">
                  ₹85,000.00 projected inflows minus ₹54,500.00 projected outflows
                </TableCell>
                <TableCell className="text-right font-semibold">
                  <CurrencyAmount
                    amount={SAMPLE_JANUARY_PROJECTION.projectedNetCashFlow}
                    variant="signed"
                  />
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-semibold">
                  Projected 31 Jan 2027 closing balance
                </TableCell>
                <TableCell className="text-xs text-[var(--muted-foreground)]">
                  Assumed ₹1,51,900.00 opening + ₹30,500.00 illustrative net flow
                </TableCell>
                <TableCell className="text-right font-semibold">
                  <CurrencyAmount amount={SAMPLE_JANUARY_PROJECTION.projectedClosingBalance} />
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <CashFlowSvgChart
        title="Recorded History vs. Illustrative January 2027 Projection"
        description="Projected Jan 27 bars use dashed outlines and hatching so estimates stay clearly separate from recorded Jul–Dec 2026 figures."
        series={SAMPLE_CASH_FLOW_SERIES}
        defaultShowTable
      />
    </div>
  );
}
