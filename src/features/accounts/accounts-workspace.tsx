"use client";

import * as React from "react";
import { Archive, ArrowLeftRight, ShieldAlert } from "lucide-react";
import { TransferFlowIcon } from "@/components/icons/caja-icons";
import { CurrencyAmount } from "@/components/shared/currency-amount";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input, Label } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  getActiveSampleAccounts,
  getArchivedSampleAccounts,
  PAYMENT_METHOD_LABELS,
  SAMPLE_SUMMARY,
  SAMPLE_TRANSFERS,
} from "@/features/demo-data/sample-ledger";
import { formatCalendarDate } from "@/lib/formatting/date";
import type { SampleAccount } from "@/types/demo";

const ACCOUNT_TYPE_LABELS: Record<SampleAccount["type"], string> = {
  BANK: "Bank account",
  CASH: "Physical cash",
  WALLET: "Stored-value card",
};

function AccountCard({ account }: { account: SampleAccount }) {
  const isArchived = account.status === "ARCHIVED";

  return (
    <Card className={isArchived ? "opacity-90" : "border-[var(--border-strong)]"}>
      <CardHeader className="space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant={isArchived ? "outline" : "secondary"}>
            {ACCOUNT_TYPE_LABELS[account.type]}
          </Badge>
          {isArchived ? (
            <Badge variant="outline">
              <Archive className="size-3" aria-hidden="true" />
              <span>Archived</span>
            </Badge>
          ) : (
            <Badge variant="positive">Active</Badge>
          )}
        </div>
        <CardTitle className="pt-1 text-lg">{account.name}</CardTitle>
        <CardDescription>{account.institution}</CardDescription>
      </CardHeader>

      <CardContent className="space-y-3">
        <div>
          <p className="text-xs font-medium text-[var(--label-accent)]">
            Balance on {formatCalendarDate(SAMPLE_SUMMARY.asOfDate)}
          </p>
          <div className="mt-1 text-2xl font-semibold">
            <CurrencyAmount amount={account.currentTrackedBalance} />
          </div>
        </div>

        <div className="space-y-1.5 border-t border-[var(--border)] pt-3 text-xs text-[var(--muted-foreground)]">
          <div className="flex items-center justify-between gap-2">
            <span>Opening balance ({formatCalendarDate(account.openingDate)})</span>
            <CurrencyAmount amount={account.openingAmount} />
          </div>
          <div className="flex items-center justify-between gap-2">
            <span>01 Dec balance</span>
            <CurrencyAmount amount={account.decemberOpeningBalance} />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <span>Payment methods</span>
            <span className="text-[var(--foreground)]">
              {account.supportedMethods.map((m) => PAYMENT_METHOD_LABELS[m]).join(" · ")}
            </span>
          </div>
        </div>

        <p className="rounded-md bg-[var(--muted)]/60 p-2.5 text-xs leading-relaxed text-[var(--muted-foreground)]">
          {account.note}
        </p>
      </CardContent>

      <CardFooter className="flex-wrap justify-between gap-2 text-xs">
        <span className="text-[var(--muted-foreground)]">
          {isArchived ? "Closed to new entries" : "Requires ₹0.00 balance before archiving"}
        </span>
        <Button variant="ghost" size="sm" disabled className="min-h-11 sm:min-h-9">
          {isArchived ? "Archived" : "Reconcile (Preview only)"}
        </Button>
      </CardFooter>
    </Card>
  );
}

export function TransferPreviewDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="min-h-11">
          <ArrowLeftRight className="size-4" aria-hidden="true" />
          <span>Preview transfer</span>
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Internal account transfer</DialogTitle>
          <DialogDescription>
            Transfers move existing INR funds between two of your own accounts in one paired entry
            without changing your combined balance or counting as income or spending.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-3.5 py-2">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="tr-source">From account</Label>
              <Input id="tr-source" value="HDFC Savings Account" readOnly />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="tr-dest">To account</Label>
              <Input id="tr-dest" value="Physical Cash" readOnly />
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="tr-amount">Amount (INR)</Label>
              <Input id="tr-amount" value="5000.00" readOnly className="font-mono" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="tr-date">Transfer date</Label>
              <Input id="tr-date" value="2026-12-20" readOnly className="font-mono" />
            </div>
          </div>
          <p className="rounded-md border border-[var(--border)] bg-[var(--muted)] p-3 text-xs text-[var(--muted-foreground)]">
            Preview only: Saving new transfers is disabled in demo mode so sample balances remain
            reconciled at {"\u20B91,51,900.00"}.
          </p>
        </div>

        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Close</Button>
          </DialogClose>
          <Button disabled>Record transfer (Preview only)</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function AccountsWorkspace() {
  const activeAccounts = getActiveSampleAccounts();
  const archivedAccounts = getArchivedSampleAccounts();

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-[var(--border-strong)]">
          <CardHeader className="pb-2">
            <span className="text-xs font-medium text-[var(--label-accent)]">
              Combined Active Balance ({formatCalendarDate(SAMPLE_SUMMARY.asOfDate)})
            </span>
            <div className="mt-1 text-2xl font-semibold">
              <CurrencyAmount amount={SAMPLE_SUMMARY.closingTrackedBalance} />
            </div>
          </CardHeader>
          <CardContent className="text-xs text-[var(--muted-foreground)]">
            3 active INR accounts: {"\u20B91,46,700.00"} bank + {"\u20B93,850.00"} cash +{" "}
            {"\u20B91,350.00"} transit card.
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <span className="text-xs font-medium text-[var(--label-accent)]">
              Internal Transfers ({SAMPLE_SUMMARY.periodLabel})
            </span>
            <div className="mt-1 text-2xl font-semibold">
              <CurrencyAmount amount={SAMPLE_SUMMARY.decemberInternalTransfersVolume} />
            </div>
          </CardHeader>
          <CardContent className="text-xs text-[var(--muted-foreground)]">
            2 transfers between owned accounts. Combined balance change is{" "}
            <span className="font-mono text-[var(--foreground)]">{"\u20B90.00"}</span>.
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <ShieldAlert className="size-4 text-[var(--primary-text)]" aria-hidden="true" />
              <span className="text-xs font-medium text-[var(--label-accent)]">
                Account &amp; Payment Method Rule
              </span>
            </div>
          </CardHeader>
          <CardContent className="text-xs leading-relaxed text-[var(--muted-foreground)]">
            UPI is recorded as a payment method on your bank account—never as a separate account.
            Accounts must reach {"\u20B90.00"} before archiving.
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="active" className="space-y-4">
        <TabsList>
          <TabsTrigger value="active">Active accounts ({activeAccounts.length})</TabsTrigger>
          <TabsTrigger value="archived">Archived ({archivedAccounts.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="active">
          <div className="grid gap-4 lg:grid-cols-3">
            {activeAccounts.map((account) => (
              <AccountCard key={account.id} account={account} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="archived">
          <div className="grid gap-4 lg:grid-cols-3">
            {archivedAccounts.map((account) => (
              <AccountCard key={account.id} account={account} />
            ))}
          </div>
        </TabsContent>
      </Tabs>

      <Card>
        <CardHeader>
          <CardTitle>Internal Transfers ({SAMPLE_SUMMARY.periodLabel})</CardTitle>
          <CardDescription>
            Each transfer is stored once with paired source and destination account effects.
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
              {SAMPLE_TRANSFERS.map((tr) => (
                <TableRow key={tr.id}>
                  <TableCell className="font-mono text-xs whitespace-nowrap text-[var(--muted-foreground)]">
                    {formatCalendarDate(tr.date)}
                  </TableCell>
                  <TableCell>
                    <div className="inline-flex items-center gap-2 font-medium text-[var(--foreground)]">
                      <TransferFlowIcon className="text-[var(--label-accent)]" />
                      <span>{tr.title}</span>
                    </div>
                    <div className="text-xs text-[var(--muted-foreground)]">{tr.note}</div>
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
    </div>
  );
}
