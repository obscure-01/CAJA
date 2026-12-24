import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { CurrencyAmount } from "@/components/shared/currency-amount";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, Label } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  computeIllustrativePurchaseScenario,
  SAMPLE_JANUARY_PROJECTION,
  SAMPLE_SUMMARY,
} from "@/features/demo-data/sample-ledger";
import { formatCalendarDate } from "@/lib/formatting/date";

export const metadata: Metadata = {
  title: "What-if",
};

export default function SimulatorPreviewPage() {
  const scenario = computeIllustrativePurchaseScenario("18000.00");
  const formattedAsOf = formatCalendarDate(SAMPLE_SUMMARY.asOfDate);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Planning · Preview"
        title="What-if Purchase Preview"
        description="See how an illustrative one-time purchase changes your available cash after goals and your projected 31 Jan 2027 closing balance without changing saved ledger records."
      />

      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="min-w-0 lg:col-span-5">
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <CardTitle>Sample Purchase Scenario</CardTitle>
              <Badge variant="accent">Preview only</Badge>
            </div>
            <CardDescription>
              Read-only demonstration showing a single hypothetical {"\u20B918,000.00"} purchase.
              Your sample ledger stays untouched.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3.5">
            <div className="space-y-1.5">
              <Label htmlFor="sim-title">Planned item</Label>
              <Input id="sim-title" value="External 27-inch Monitor" readOnly />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="sim-amount">Amount (INR)</Label>
                <Input
                  id="sim-amount"
                  value={scenario.purchaseAmount}
                  readOnly
                  className="font-mono"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="sim-date">Planned date</Label>
                <Input id="sim-date" value="2026-12-24" readOnly className="font-mono" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="sim-account">Paying account</Label>
              <Input id="sim-account" value="HDFC Savings Account" readOnly />
            </div>
            <Button variant="outline" disabled className="w-full">
              Custom recalculation (Coming soon)
            </Button>
          </CardContent>
        </Card>

        <Card className="min-w-0 border-[var(--border-strong)] lg:col-span-7">
          <CardHeader>
            <CardTitle>Baseline vs. Illustrative {"\u20B918,000.00"} Purchase</CardTitle>
            <CardDescription>
              Starts from the {formattedAsOf} balance ({"\u20B91,51,900.00"}), subtracts the
              purchase once, and deducts {"\u20B935,000.00"} in goal reservations once without
              double-counting.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 px-0 pb-3">
            <Table containerLabel="What-if purchase impact comparison">
              <TableHeader>
                <TableRow>
                  <TableHead>Metric</TableHead>
                  <TableHead className="text-right">Current baseline</TableHead>
                  <TableHead className="text-right">With {"\u20B918,000.00"} purchase</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium">Tracked balance ({formattedAsOf})</TableCell>
                  <TableCell className="text-right">
                    <CurrencyAmount amount={scenario.baselineTrackedBalance} />
                  </TableCell>
                  <TableCell className="text-right">
                    <CurrencyAmount amount={scenario.afterPurchaseTrackedBalance} />
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Set aside for goals (unchanged)</TableCell>
                  <TableCell className="text-right">
                    <CurrencyAmount amount={scenario.goalReservations} />
                  </TableCell>
                  <TableCell className="text-right">
                    <CurrencyAmount amount={scenario.goalReservations} />
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Available after goals</TableCell>
                  <TableCell className="text-right">
                    <CurrencyAmount
                      amount={scenario.baselineAfterGoals}
                      className="font-semibold"
                    />
                  </TableCell>
                  <TableCell className="text-right">
                    <CurrencyAmount
                      amount={scenario.afterPurchaseAfterGoals}
                      className="font-semibold"
                    />
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">
                    Projected 31 Jan 2027 close ({SAMPLE_JANUARY_PROJECTION.windowLabel})
                  </TableCell>
                  <TableCell className="text-right">
                    <CurrencyAmount amount={scenario.baselineJanuaryClosing} />
                  </TableCell>
                  <TableCell className="text-right">
                    <CurrencyAmount amount={scenario.afterPurchaseJanuaryClosing} />
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>

            <p className="px-5 text-xs leading-relaxed text-[var(--muted-foreground)]">
              Forecast assumption: Projected January figures carry forward the {formattedAsOf}{" "}
              balance unchanged (excluding the pending 31 Dec 2026{" "}
              <CurrencyAmount amount={SAMPLE_JANUARY_PROJECTION.excludedPendingDec31BillAmount} />{" "}
              bill until confirmed) and apply +{""}
              <CurrencyAmount amount={SAMPLE_JANUARY_PROJECTION.projectedNetCashFlow} /> January
              illustrative net flow.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
