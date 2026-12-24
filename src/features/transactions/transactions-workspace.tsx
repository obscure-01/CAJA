"use client";

import * as React from "react";
import { Paperclip, Search } from "lucide-react";
import { TransferFlowIcon } from "@/components/icons/caja-icons";
import { CurrencyAmount } from "@/components/shared/currency-amount";
import { EmptyState, ErrorState, LedgerLoadingSkeleton } from "@/components/shared/feedback-states";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, Label } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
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
  getActiveSampleAccounts,
  PAYMENT_METHOD_LABELS,
  SAMPLE_SUMMARY,
  SAMPLE_TRANSACTIONS,
  SAMPLE_TRANSFERS,
} from "@/features/demo-data/sample-ledger";
import { formatCalendarDate } from "@/lib/formatting/date";
import type { SampleTransaction } from "@/types/demo";

type DirectionFilter = "ALL" | "INCOME" | "EXPENSE" | "TRANSFERS";
type ViewPreviewMode = "ledger" | "empty" | "loading" | "error";

const DEMO_VIEW_MODES: readonly { value: ViewPreviewMode; label: string }[] = [
  { value: "ledger", label: "Recorded list" },
  { value: "empty", label: "Empty state" },
  { value: "loading", label: "Loading state" },
  { value: "error", label: "Error state" },
];

export function TransactionsWorkspace() {
  const [query, setQuery] = React.useState("");
  const [direction, setDirection] = React.useState<DirectionFilter>("ALL");
  const [accountFilter, setAccountFilter] = React.useState<string>("ALL");
  const [viewMode, setViewMode] = React.useState<ViewPreviewMode>("ledger");
  const [selectedTx, setSelectedTx] = React.useState<SampleTransaction | null>(null);
  const detailTriggerRef = React.useRef<HTMLButtonElement | null>(null);

  const activeAccounts = React.useMemo(() => getActiveSampleAccounts(), []);
  const normalizedQuery = query.trim().toLowerCase();

  const openTransactionDetail = (tx: SampleTransaction, trigger: HTMLButtonElement) => {
    detailTriggerRef.current = trigger;
    setSelectedTx(tx);
  };

  // Scope income & expense transactions by active search and account selection first
  // so tab counts always agree with the active search/account scope.
  const scopedTransactions = React.useMemo(() => {
    return SAMPLE_TRANSACTIONS.filter((tx) => {
      if (accountFilter !== "ALL" && tx.accountId !== accountFilter) return false;
      if (normalizedQuery) {
        const haystack =
          `${tx.title} ${tx.category} ${tx.accountName} ${PAYMENT_METHOD_LABELS[tx.paymentMethod]}`.toLowerCase();
        if (!haystack.includes(normalizedQuery)) return false;
      }
      return true;
    });
  }, [accountFilter, normalizedQuery]);

  // Scope transfers by active search and account selection (matching either side of the transfer)
  const scopedTransfers = React.useMemo(() => {
    return SAMPLE_TRANSFERS.filter((tr) => {
      if (
        accountFilter !== "ALL" &&
        tr.sourceAccountId !== accountFilter &&
        tr.destinationAccountId !== accountFilter
      ) {
        return false;
      }
      if (normalizedQuery) {
        const haystack =
          `${tr.title} ${tr.note} ${tr.sourceAccountName} ${tr.destinationAccountName} ${PAYMENT_METHOD_LABELS[tr.paymentMethod]}`.toLowerCase();
        if (!haystack.includes(normalizedQuery)) return false;
      }
      return true;
    });
  }, [accountFilter, normalizedQuery]);

  const scopedIncomeRows = React.useMemo(
    () => scopedTransactions.filter((tx) => tx.direction === "INCOME"),
    [scopedTransactions],
  );
  const scopedExpenseRows = React.useMemo(
    () => scopedTransactions.filter((tx) => tx.direction === "EXPENSE"),
    [scopedTransactions],
  );

  const visibleTransactions =
    direction === "INCOME"
      ? scopedIncomeRows
      : direction === "EXPENSE"
        ? scopedExpenseRows
        : scopedTransactions;

  const hasActiveFilters =
    normalizedQuery.length > 0 ||
    direction !== "ALL" ||
    accountFilter !== "ALL" ||
    viewMode !== "ledger";

  const clearFilters = () => {
    setQuery("");
    setDirection("ALL");
    setAccountFilter("ALL");
    setViewMode("ledger");
  };

  const activeHeadingLabel =
    direction === "INCOME" ? "Income" : direction === "EXPENSE" ? "Expenses" : "Income & Expenses";

  return (
    <div className="space-y-5">
      {/* Clearly labelled fixed month summary strip (1–20 Dec 2026) */}
      <section aria-label="Recorded month-to-date totals" className="space-y-2">
        <p className="text-xs text-[var(--muted-foreground)]">
          Recorded totals for {SAMPLE_SUMMARY.periodLabel} ({SAMPLE_SUMMARY.periodShortLabel}, all
          active accounts)
        </p>
        <div className="grid gap-3 sm:grid-cols-3">
          <Card>
            <CardContent className="flex items-center justify-between gap-2 pt-4 pb-4">
              <span className="text-xs text-[var(--muted-foreground)]">
                Income ({SAMPLE_SUMMARY.incomeEntryCount})
              </span>
              <CurrencyAmount
                amount={SAMPLE_SUMMARY.decemberIncome}
                variant="income"
                showDirectionIcon
                className="text-sm font-semibold"
              />
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center justify-between gap-2 pt-4 pb-4">
              <span className="text-xs text-[var(--muted-foreground)]">
                Expenses ({SAMPLE_SUMMARY.expenseEntryCount})
              </span>
              <CurrencyAmount
                amount={SAMPLE_SUMMARY.decemberExpense}
                variant="expense"
                showDirectionIcon
                className="text-sm font-semibold"
              />
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center justify-between gap-2 pt-4 pb-4">
              <span className="text-xs text-[var(--muted-foreground)]">Net cash flow</span>
              <CurrencyAmount
                amount={SAMPLE_SUMMARY.decemberNetCashFlow}
                variant="signed"
                className="text-sm font-semibold"
              />
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Primary transaction search, account filter, and dynamic count tabs */}
      <Card>
        <CardContent className="space-y-4 pt-5">
          <div className="grid gap-3 md:grid-cols-12">
            <div className="space-y-1.5 md:col-span-8">
              <Label htmlFor="ledger-search">Search description, category, or payment method</Label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[var(--muted-foreground)]"
                  aria-hidden="true"
                />
                <Input
                  id="ledger-search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search rent, groceries, UPI, metro..."
                  className="pl-9"
                />
              </div>
            </div>

            <div className="space-y-1.5 md:col-span-4">
              <Label htmlFor="account-filter-trigger">Account</Label>
              <Select value={accountFilter} onValueChange={setAccountFilter}>
                <SelectTrigger id="account-filter-trigger" aria-label="Filter by account">
                  <SelectValue placeholder="All active accounts" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">All active accounts</SelectItem>
                  {activeAccounts.map((acc) => (
                    <SelectItem key={acc.id} value={acc.id}>
                      {acc.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <Tabs value={direction} onValueChange={(next) => setDirection(next as DirectionFilter)}>
              <TabsList>
                <TabsTrigger value="ALL">
                  Income &amp; expenses ({scopedTransactions.length})
                </TabsTrigger>
                <TabsTrigger value="INCOME">Income ({scopedIncomeRows.length})</TabsTrigger>
                <TabsTrigger value="EXPENSE">Expenses ({scopedExpenseRows.length})</TabsTrigger>
                <TabsTrigger value="TRANSFERS">Transfers ({scopedTransfers.length})</TabsTrigger>
              </TabsList>
            </Tabs>

            {hasActiveFilters ? (
              <Button
                variant="outline"
                size="sm"
                onClick={clearFilters}
                className="min-h-11 sm:min-h-9"
              >
                Clear filters
              </Button>
            ) : null}
          </div>
        </CardContent>
      </Card>

      {/* Main list / state view */}
      {viewMode === "loading" ? (
        <LedgerLoadingSkeleton rows={6} />
      ) : viewMode === "error" ? (
        <ErrorState
          title="Could not load transactions"
          description="This demo preview shows how CAJA handles a temporary loading error while keeping your selected filters intact."
          action={
            <Button variant="outline" onClick={() => setViewMode("ledger")}>
              Return to recorded list
            </Button>
          }
        />
      ) : viewMode === "empty" ? (
        <EmptyState
          title="No transactions recorded in this period"
          description="When a period has no entries yet, CAJA separates a genuine empty state from a loading failure."
          action={
            <Button variant="outline" onClick={() => setViewMode("ledger")}>
              Return to recorded list
            </Button>
          }
        />
      ) : direction === "TRANSFERS" ? (
        scopedTransfers.length === 0 ? (
          <EmptyState
            title="No matching transfers"
            description="No internal transfers in 1–20 Dec 2026 matched your current search or account filter."
            action={
              <Button variant="outline" onClick={clearFilters}>
                Clear filters
              </Button>
            }
          />
        ) : (
          <Card>
            <CardHeader>
              <CardTitle>
                Internal Transfers · {SAMPLE_SUMMARY.periodLabel} ({scopedTransfers.length})
              </CardTitle>
              <CardDescription>
                Internal transfers move money between your own accounts and are excluded from income
                and expenses. Each transfer is listed once.
              </CardDescription>
            </CardHeader>
            <CardContent className="px-0 pb-2">
              <Table containerLabel="Internal transfers">
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Transfer</TableHead>
                    <TableHead>From → To</TableHead>
                    <TableHead>Payment method</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {scopedTransfers.map((tr) => (
                    <TableRow key={tr.id}>
                      <TableCell className="font-mono text-xs whitespace-nowrap text-[var(--muted-foreground)]">
                        {formatCalendarDate(tr.date)}
                      </TableCell>
                      <TableCell className="font-medium">
                        <span className="inline-flex items-center gap-2">
                          <TransferFlowIcon className="text-[var(--label-accent)]" />
                          <span>{tr.title}</span>
                        </span>
                      </TableCell>
                      <TableCell className="text-xs text-[var(--foreground-secondary)]">
                        {tr.sourceAccountName} → {tr.destinationAccountName}
                      </TableCell>
                      <TableCell className="text-xs text-[var(--muted-foreground)]">
                        {PAYMENT_METHOD_LABELS[tr.paymentMethod]}
                      </TableCell>
                      <TableCell className="text-right">
                        <CurrencyAmount amount={tr.amount} className="font-medium" />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        )
      ) : visibleTransactions.length === 0 ? (
        <EmptyState
          title="No matching transactions"
          description="No recorded transactions in 1–20 Dec 2026 matched your current search or account filter."
          action={
            <Button variant="outline" onClick={clearFilters}>
              Clear filters
            </Button>
          }
        />
      ) : (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle>
              {activeHeadingLabel} · {SAMPLE_SUMMARY.periodLabel} ({visibleTransactions.length})
            </CardTitle>
            <CardDescription>
              Select any transaction to view payment details, budget scope, and receipt notes.
            </CardDescription>
          </CardHeader>

          <CardContent className="px-0 pb-2">
            {/* Mobile compact stacked rows (protects currency signs and amounts from clipping) */}
            <ul className="divide-y divide-[var(--border)] px-4 md:hidden">
              {visibleTransactions.map((tx) => (
                <li key={tx.id}>
                  <button
                    type="button"
                    aria-label={`Inspect transaction ${tx.title}`}
                    onClick={(event) => openTransactionDetail(tx, event.currentTarget)}
                    className="flex min-h-14 w-full items-start justify-between gap-3 rounded-sm py-3 text-left transition-colors hover:bg-[var(--surface-hover)]"
                  >
                    <span className="min-w-0 space-y-1">
                      <span className="block truncate text-sm font-medium text-[var(--foreground)]">
                        {tx.title}
                      </span>
                      <span className="block text-xs text-[var(--muted-foreground)]">
                        {formatCalendarDate(tx.date, "short")} · {tx.category} ·{" "}
                        {PAYMENT_METHOD_LABELS[tx.paymentMethod]}
                      </span>
                    </span>
                    <CurrencyAmount
                      amount={tx.amount}
                      variant={tx.direction === "INCOME" ? "income" : "expense"}
                      showDirectionIcon
                      className="shrink-0 pt-0.5 text-sm font-medium"
                    />
                  </button>
                </li>
              ))}
            </ul>

            {/* Tablet & desktop tabular view */}
            <div className="hidden md:block">
              <Table containerLabel="Recorded transactions">
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Account &amp; payment method</TableHead>
                    <TableHead className="text-right">Amount (INR)</TableHead>
                    <TableHead className="text-right">Payment details</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {visibleTransactions.map((tx) => (
                    <TableRow key={tx.id} selected={selectedTx?.id === tx.id}>
                      <TableCell className="font-mono text-xs whitespace-nowrap text-[var(--muted-foreground)]">
                        {formatCalendarDate(tx.date)}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2 font-medium text-[var(--foreground)]">
                          <span>{tx.title}</span>
                          {tx.hasReceipt ? (
                            <Paperclip
                              className="size-3.5 shrink-0 text-[var(--label-accent)]"
                              aria-label="Receipt attached"
                            />
                          ) : null}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <Badge variant="secondary">{tx.category}</Badge>
                          {tx.direction === "EXPENSE" && !tx.isBudgetedCategory ? (
                            <span className="text-[11px] text-[var(--muted-foreground)]">
                              Outside budget
                            </span>
                          ) : null}
                        </div>
                      </TableCell>
                      <TableCell className="text-xs">
                        <div className="font-medium text-[var(--foreground-secondary)]">
                          {tx.accountName}
                        </div>
                        <div className="text-[var(--muted-foreground)]">
                          {PAYMENT_METHOD_LABELS[tx.paymentMethod]}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <CurrencyAmount
                          amount={tx.amount}
                          variant={tx.direction === "INCOME" ? "income" : "expense"}
                          showDirectionIcon
                          className="font-medium"
                        />
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={(event) => openTransactionDetail(tx, event.currentTarget)}
                          aria-label={`Inspect transaction ${tx.title}`}
                        >
                          Details
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Separate discreet Demo Options bar for UI state examples */}
      <section
        aria-label="Demo display options"
        className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-[var(--border)] bg-[var(--card)] px-4 py-3 text-xs"
      >
        <div className="space-y-0.5">
          <p className="font-medium text-[var(--foreground)]">Demo options · UI state examples</p>
          <p className="text-[var(--muted-foreground)]">
            Preview how this screen presents empty, loading, and error states.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="State view">
          {DEMO_VIEW_MODES.map((mode) => (
            <Button
              key={mode.value}
              variant={viewMode === mode.value ? "secondary" : "ghost"}
              size="sm"
              aria-pressed={viewMode === mode.value}
              onClick={() => setViewMode(mode.value)}
              className="min-h-9"
            >
              {mode.label}
            </Button>
          ))}
        </div>
      </section>

      {/* Accessible Transaction Details Drawer */}
      <Sheet open={selectedTx !== null} onOpenChange={(open) => !open && setSelectedTx(null)}>
        <SheetContent
          side="right"
          closeLabel="Close transaction details"
          onCloseAutoFocus={(event) => {
            if (detailTriggerRef.current) {
              event.preventDefault();
              detailTriggerRef.current.focus();
            }
          }}
          className="overflow-y-auto"
        >
          {selectedTx ? (
            <>
              <SheetHeader>
                <SheetTitle>{selectedTx.title}</SheetTitle>
                <SheetDescription>
                  Recorded on {formatCalendarDate(selectedTx.date)} ({SAMPLE_SUMMARY.timezone})
                </SheetDescription>
              </SheetHeader>

              <div className="space-y-5 p-5 text-sm">
                <div className="rounded-md border border-[var(--border-strong)] bg-[var(--muted)] p-4">
                  <p className="text-xs font-medium text-[var(--label-accent)]">
                    {selectedTx.direction === "INCOME" ? "Recorded income" : "Recorded expense"}
                  </p>
                  <div className="mt-1.5 text-2xl font-semibold">
                    <CurrencyAmount
                      amount={selectedTx.amount}
                      variant={selectedTx.direction === "INCOME" ? "income" : "expense"}
                      showDirectionIcon
                    />
                  </div>
                </div>

                <dl className="space-y-3 text-xs">
                  <div className="flex justify-between gap-3 border-b border-[var(--border)] pb-2.5">
                    <dt className="text-[var(--muted-foreground)]">Account</dt>
                    <dd className="text-right font-medium text-[var(--foreground)]">
                      {selectedTx.accountName}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-[var(--border)] pb-2.5">
                    <dt className="text-[var(--muted-foreground)]">Payment method</dt>
                    <dd className="text-right font-medium text-[var(--foreground)]">
                      {PAYMENT_METHOD_LABELS[selectedTx.paymentMethod]}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-[var(--border)] pb-2.5">
                    <dt className="text-[var(--muted-foreground)]">Category</dt>
                    <dd className="text-right font-medium text-[var(--foreground)]">
                      {selectedTx.category}
                    </dd>
                  </div>
                  {selectedTx.direction === "EXPENSE" ? (
                    <div className="flex justify-between gap-3 border-b border-[var(--border)] pb-2.5">
                      <dt className="text-[var(--muted-foreground)]">Monthly budget</dt>
                      <dd className="text-right font-medium text-[var(--foreground)]">
                        {selectedTx.isBudgetedCategory
                          ? "Included in monthly category limit"
                          : "Tracked outside monthly category limits"}
                      </dd>
                    </div>
                  ) : null}
                  <div className="flex justify-between gap-3 border-b border-[var(--border)] pb-2.5">
                    <dt className="text-[var(--muted-foreground)]">Receipt</dt>
                    <dd className="text-right font-medium text-[var(--foreground)]">
                      {selectedTx.hasReceipt ? "Sample receipt note linked" : "None attached"}
                    </dd>
                  </div>
                  {selectedTx.note ? (
                    <div className="space-y-1 pt-1">
                      <dt className="text-[var(--muted-foreground)]">Payment details</dt>
                      <dd className="leading-relaxed text-[var(--foreground)]">
                        {selectedTx.note}
                      </dd>
                    </div>
                  ) : null}
                </dl>

                <div className="space-y-2 border-t border-[var(--border)] pt-4">
                  <Button variant="outline" disabled className="w-full">
                    Edit entry (Preview only)
                  </Button>
                  <Button variant="outline" disabled className="w-full">
                    Delete entry (Preview only)
                  </Button>
                </div>
              </div>
            </>
          ) : null}
        </SheetContent>
      </Sheet>
    </div>
  );
}
