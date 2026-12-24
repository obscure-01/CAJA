"use client";

import * as React from "react";
import { Table2 } from "lucide-react";
import { CurrencyAmount } from "@/components/shared/currency-amount";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { exactPaiseFromDecimal, formatINR } from "@/lib/formatting/currency";
import type { SampleMonthlyCashFlowPoint } from "@/types/demo";

export interface CashFlowSvgChartProps {
  title: string;
  description: string;
  series: readonly SampleMonthlyCashFlowPoint[];
  defaultShowTable?: boolean;
}

export function CashFlowSvgChart({
  title,
  description,
  series,
  defaultShowTable = false,
}: CashFlowSvgChartProps) {
  const [showTable, setShowTable] = React.useState(defaultShowTable);
  const reactId = React.useId();
  const titleId = `${reactId}-chart-title`;
  const descId = `${reactId}-chart-desc`;
  const tableRegionId = `${reactId}-chart-table`;
  const expensePatternId = `${reactId}-expense-stripe`;
  const projectedPatternId = `${reactId}-projected-hatch`;

  const maxRupees = React.useMemo(() => {
    let highest = 10000;
    for (const point of series) {
      const inc = Number(exactPaiseFromDecimal(point.income) / 100n);
      const exp = Number(exactPaiseFromDecimal(point.expense) / 100n);
      highest = Math.max(highest, inc, exp);
    }
    return Math.ceil(highest / 20000) * 20000;
  }, [series]);

  const svgWidth = 680;
  const svgHeight = 250;
  const padLeft = 72;
  const padRight = 20;
  const padTop = 20;
  const padBottom = 46;
  const plotWidth = svgWidth - padLeft - padRight;
  const plotHeight = svgHeight - padTop - padBottom;

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((ratio) => Math.round(maxRupees * ratio));
  const groupWidth = series.length > 0 ? plotWidth / series.length : plotWidth;
  const barWidth = Math.min(20, Math.max(12, groupWidth * 0.26));

  const recordedCount = series.filter((item) => !item.isProjected).length;
  const projectedCount = series.length - recordedCount;

  return (
    <Card>
      <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1">
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </div>
        <Button
          variant="outline"
          size="sm"
          aria-expanded={showTable}
          aria-controls={tableRegionId}
          onClick={() => setShowTable((prev) => !prev)}
          className="min-h-11 self-start sm:min-h-9"
        >
          <Table2 className="size-3.5" aria-hidden="true" />
          <span>{showTable ? "Hide data table" : "View data table"}</span>
        </Button>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Legend with non-color visual distinctions */}
        <div
          aria-label="Chart series legend"
          className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[var(--foreground-secondary)]"
        >
          <span className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="inline-block size-3 rounded-[2px] bg-[var(--chart-income)]"
            />
            <span>Recorded income (solid)</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="inline-block size-3 rounded-[2px] border border-[var(--chart-expense)] bg-[var(--chart-expense)]/70"
            />
            <span>Recorded expenses (striped)</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="inline-block size-3 rounded-[2px] border border-dashed border-[var(--chart-projected)] bg-transparent"
            />
            <span>Projected month (dashed outline)</span>
          </span>
        </div>

        <div className="w-full overflow-x-auto">
          <svg
            role="img"
            aria-labelledby={`${titleId} ${descId}`}
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            className="h-auto w-full select-none"
          >
            <title id={titleId}>{title}</title>
            <desc id={descId}>
              {`Comparison across ${recordedCount} recorded periods (July through 1–20 Dec 2026) and ${projectedCount} illustrative projected month (1–31 Jan 2027) in INR. Expand the accompanying data table for exact figures.`}
            </desc>

            <defs>
              <pattern
                id={expensePatternId}
                width="6"
                height="6"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(45)"
              >
                <rect width="6" height="6" fill="var(--chart-expense)" fillOpacity="0.82" />
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="6"
                  stroke="var(--card)"
                  strokeWidth="1.5"
                  strokeOpacity="0.45"
                />
              </pattern>

              <pattern
                id={projectedPatternId}
                width="6"
                height="6"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(-45)"
              >
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="6"
                  stroke="var(--chart-projected)"
                  strokeWidth="1.5"
                  strokeOpacity="0.4"
                />
              </pattern>
            </defs>

            {/* Horizontal grid lines & Y-axis INR ticks */}
            {yTicks.map((tickValue) => {
              const y = padTop + plotHeight - (tickValue / maxRupees) * plotHeight;
              const tickLabel =
                tickValue === 0 ? "\u20B90" : formatINR(`${tickValue}.00`, { omitZeroPaise: true });
              return (
                <g key={tickValue}>
                  <line
                    x1={padLeft}
                    y1={y}
                    x2={svgWidth - padRight}
                    y2={y}
                    stroke="var(--chart-grid)"
                    strokeWidth="1"
                    strokeDasharray={tickValue === 0 ? undefined : "3 3"}
                  />
                  <text
                    x={padLeft - 8}
                    y={y + 4}
                    textAnchor="end"
                    fill="var(--chart-axis)"
                    fontSize="11"
                    fontFamily="var(--font-mono)"
                  >
                    {tickLabel}
                  </text>
                </g>
              );
            })}

            {/* Monthly bar pairs */}
            {series.map((point, index) => {
              const incomeRupees = Number(exactPaiseFromDecimal(point.income) / 100n);
              const expenseRupees = Number(exactPaiseFromDecimal(point.expense) / 100n);

              const incomeHeight = Math.max(2, (incomeRupees / maxRupees) * plotHeight);
              const expenseHeight = Math.max(2, (expenseRupees / maxRupees) * plotHeight);

              const centerX = padLeft + index * groupWidth + groupWidth / 2;
              const incomeX = centerX - barWidth - 2;
              const expenseX = centerX + 2;
              const incomeY = padTop + plotHeight - incomeHeight;
              const expenseY = padTop + plotHeight - expenseHeight;

              return (
                <g key={point.monthKey}>
                  {point.isProjected ? (
                    <rect
                      x={centerX - barWidth - 8}
                      y={padTop}
                      width={barWidth * 2 + 16}
                      height={plotHeight}
                      rx="4"
                      fill="var(--muted)"
                      fillOpacity="0.45"
                    />
                  ) : null}

                  {/* Income bar */}
                  <rect
                    x={incomeX}
                    y={incomeY}
                    width={barWidth}
                    height={incomeHeight}
                    rx="2"
                    fill={point.isProjected ? `url(#${projectedPatternId})` : "var(--chart-income)"}
                    stroke={point.isProjected ? "var(--chart-projected)" : "var(--chart-income)"}
                    strokeWidth="1.5"
                    strokeDasharray={point.isProjected ? "4 2" : undefined}
                  />

                  {/* Expense bar */}
                  <rect
                    x={expenseX}
                    y={expenseY}
                    width={barWidth}
                    height={expenseHeight}
                    rx="2"
                    fill={
                      point.isProjected
                        ? `url(#${projectedPatternId})`
                        : `url(#${expensePatternId})`
                    }
                    stroke={point.isProjected ? "var(--chart-projected)" : "var(--chart-expense)"}
                    strokeWidth="1.5"
                    strokeDasharray={point.isProjected ? "4 2" : undefined}
                  />

                  {/* Month X-axis label */}
                  <text
                    x={centerX}
                    y={padTop + plotHeight + 18}
                    textAnchor="middle"
                    fill="var(--foreground)"
                    fontSize="11.5"
                    fontWeight={point.isProjected ? "600" : "500"}
                  >
                    {point.monthLabel}
                  </text>
                  {point.isProjected ? (
                    <text
                      x={centerX}
                      y={padTop + plotHeight + 33}
                      textAnchor="middle"
                      fill="var(--primary-text)"
                      fontSize="10.5"
                      fontWeight="600"
                    >
                      Projected
                    </text>
                  ) : null}
                </g>
              );
            })}
          </svg>
        </div>

        <p className="text-xs text-[var(--muted-foreground)]">
          * Dec 26 covers recorded entries from 1–20 Dec 2026 (so far). Jan 27 shows an illustrative
          1–31 Jan 2027 calendar-month estimate.
        </p>

        {/* Accessible tabular companion */}
        {showTable ? (
          <div id={tableRegionId} className="rounded-md border border-[var(--border)]">
            <Table containerLabel={`${title} data table`}>
              <TableCaption className="px-3.5 pb-3">
                Internal transfers and opening balances are excluded from monthly income and expense
                bars.
              </TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead>Period</TableHead>
                  <TableHead>Coverage</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead className="text-right">Income</TableHead>
                  <TableHead className="text-right">Expenses</TableHead>
                  <TableHead className="text-right">Net Flow</TableHead>
                  <TableHead className="text-right">Closing Balance</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {series.map((point) => (
                  <TableRow key={point.monthKey}>
                    <TableCell className="font-medium whitespace-nowrap">
                      {point.monthLabel}
                    </TableCell>
                    <TableCell className="text-xs whitespace-nowrap text-[var(--muted-foreground)]">
                      {point.periodCoverageLabel}
                    </TableCell>
                    <TableCell>
                      {point.isProjected ? (
                        <Badge variant="accent">Projected</Badge>
                      ) : (
                        <Badge variant="secondary">Recorded</Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <CurrencyAmount amount={point.income} variant="income" />
                    </TableCell>
                    <TableCell className="text-right">
                      <CurrencyAmount amount={point.expense} variant="expense" />
                    </TableCell>
                    <TableCell className="text-right">
                      <CurrencyAmount amount={point.netCashFlow} variant="signed" />
                    </TableCell>
                    <TableCell className="text-right">
                      <CurrencyAmount amount={point.closingTrackedBalance} variant="neutral" />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
