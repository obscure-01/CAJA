"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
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
import { Input, Label } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const STEP_IDS = ["region", "account", "budgets"] as const;
type StepId = (typeof STEP_IDS)[number];

export function OnboardingStepper() {
  const [step, setStep] = React.useState<StepId>("region");
  const stepIndex = STEP_IDS.indexOf(step);

  return (
    <Tabs value={step} onValueChange={(next) => setStep(next as StepId)} className="space-y-5">
      <TabsList className="grid w-full grid-cols-1 sm:grid-cols-3">
        <TabsTrigger value="region">1. Currency &amp; timezone</TabsTrigger>
        <TabsTrigger value="account">2. Opening balance</TabsTrigger>
        <TabsTrigger value="budgets">3. Monthly budgets</TabsTrigger>
      </TabsList>

      <TabsContent value="region">
        <Card className="border-[var(--border-strong)]">
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <CardTitle>Currency and local calendar defaults</CardTitle>
              <Badge variant="accent">Preview only</Badge>
            </div>
            <CardDescription>
              Monthly budgets and scheduled due dates follow your local calendar timezone so late
              evening entries stay on the right day.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="onb-currency">Currency</Label>
              <Input id="onb-currency" value="INR (₹) — Indian Rupee" readOnly />
              <p className="text-xs text-[var(--muted-foreground)]">
                Exact two-decimal paise precision with Indian lakh and crore grouping.
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="onb-tz">Calendar timezone</Label>
              <Input id="onb-tz" value="Asia/Kolkata (IST, UTC+05:30)" readOnly />
              <p className="text-xs text-[var(--muted-foreground)]">
                Used for monthly reporting windows and due-date checks.
              </p>
            </div>
          </CardContent>
          <CardFooter className="justify-end">
            <Button onClick={() => setStep("account")}>
              <span>Next: First account</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </CardFooter>
        </Card>
      </TabsContent>

      <TabsContent value="account">
        <Card className="border-[var(--border-strong)]">
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <CardTitle>Set your first account and opening balance</CardTitle>
              <Badge variant="accent">Preview only</Badge>
            </div>
            <CardDescription>
              An opening balance sets your starting cash on a chosen date and stays separate from
              earned income.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="onb-acc-name">Account name</Label>
                <Input id="onb-acc-name" value="HDFC Savings Account" readOnly />
              </div>
              <div className="space-y-2">
                <Label htmlFor="onb-acc-type">Account type</Label>
                <Input id="onb-acc-type" value="Bank account" readOnly />
              </div>
              <div className="space-y-2">
                <Label htmlFor="onb-acc-date">Opening balance date</Label>
                <Input id="onb-acc-date" value="01 Jul 2026" readOnly className="font-mono" />
              </div>
            </div>

            <div className="rounded-md border border-[var(--border)] bg-[var(--muted)] p-3.5 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-medium text-[var(--foreground)]">
                  Sample opening balance on 01 Jul 2026
                </span>
                <CurrencyAmount amount="25000.00" className="text-sm font-semibold" />
              </div>
              <p className="mt-1.5 text-[var(--muted-foreground)]">
                Tip: Do not add UPI as a separate account when it pays from your bank account.
                Record UPI as the payment method so your money is never counted twice.
              </p>
            </div>
          </CardContent>
          <CardFooter className="flex flex-wrap justify-between gap-2">
            <Button variant="outline" onClick={() => setStep("region")}>
              <ArrowLeft className="size-4" aria-hidden="true" />
              <span>Previous</span>
            </Button>
            <Button onClick={() => setStep("budgets")}>
              <span>Next: Monthly budgets</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </CardFooter>
        </Card>
      </TabsContent>

      <TabsContent value="budgets">
        <Card className="border-[var(--border-strong)]">
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <CardTitle>Sample monthly budgets ready to explore</CardTitle>
              <Badge variant="positive">
                <CheckCircle2 className="size-3.5" aria-hidden="true" />
                <span>Sample ready</span>
              </Badge>
            </div>
            <CardDescription>
              Category budgets warn you from 80% through 100% and flag spending above 100% without
              blocking you from recording real expenses.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2">
            {[
              { name: "Housing & Rent", limit: "20000.00" },
              { name: "Utilities & Bills", limit: "10000.00" },
              { name: "Food & Groceries", limit: "8000.00" },
              { name: "Transport & Commute", limit: "6000.00" },
            ].map((b) => (
              <div
                key={b.name}
                className="flex items-center justify-between rounded-md border border-[var(--border)] bg-[var(--muted)]/60 px-3.5 py-2.5 text-xs"
              >
                <span className="font-medium text-[var(--foreground)]">{b.name}</span>
                <CurrencyAmount amount={b.limit} />
              </div>
            ))}
          </CardContent>
          <CardFooter className="flex flex-wrap justify-between gap-2">
            <Button
              variant="outline"
              onClick={() => setStep(STEP_IDS[Math.max(0, stepIndex - 1)]!)}
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              <span>Previous</span>
            </Button>
            <div className="flex flex-wrap items-center gap-2">
              <Button variant="outline" disabled>
                Save setup (Preview only)
              </Button>
              <Button asChild>
                <Link href="/dashboard">
                  <span>Explore demo</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </CardFooter>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
