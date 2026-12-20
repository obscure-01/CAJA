import Link from "next/link";
import { ArrowRight, Landmark, PiggyBank, SlidersHorizontal } from "lucide-react";
import { CajaLogo } from "@/components/icons/caja-icons";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { CurrencyAmount } from "@/components/shared/currency-amount";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SAMPLE_SUMMARY } from "@/features/demo-data/sample-ledger";
import { formatCalendarDate } from "@/lib/formatting/date";

export default function LandingPage() {
  return (
    <div className="bg-background text-foreground flex min-h-screen flex-col">
      <a
        href="#landing-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-[var(--primary)] focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-[var(--primary-foreground)]"
      >
        Skip to main content
      </a>

      <header className="border-b border-[var(--border)] bg-[var(--card)]/90">
        <div className="mx-auto flex min-h-16 max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <CajaLogo subtitle="Personal Finance & Planning" />
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button variant="ghost" size="sm" asChild className="min-h-11">
              <Link href="/login">Sign-in preview</Link>
            </Button>
            <Button size="sm" asChild className="min-h-11">
              <Link href="/dashboard">Explore demo</Link>
            </Button>
          </div>
        </div>
      </header>

      <main id="landing-main" tabIndex={-1} className="flex-1 outline-none">
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-6 lg:col-span-7">
              <DemoModeBanner />
              <div className="space-y-3">
                <p className="text-xs font-medium text-[var(--label-accent)]">
                  Personal Finance in Indian Rupees ({"\u20B9"})
                </p>
                <h1 className="font-serif text-3xl leading-tight font-medium tracking-tight text-[var(--foreground)] sm:text-5xl">
                  Track every rupee. Own every decision.
                </h1>
                <p className="max-w-xl text-base leading-relaxed text-[var(--muted-foreground)]">
                  See where your money goes across accounts, set money aside for goals, and preview
                  how an upcoming purchase affects your balance.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Button size="lg" asChild>
                  <Link href="/dashboard">
                    <span>Explore demo</span>
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/onboarding">Preview account setup</Link>
                </Button>
              </div>

              <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                Built for user-entered records: CAJA never asks for bank passwords, UPI PINs, or
                live bank connections.
              </p>
            </div>

            {/* Sample balance card */}
            <Card className="border-[var(--border-strong)] lg:col-span-5">
              <CardHeader className="border-b border-[var(--border)]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[var(--label-accent)]">
                    Balance on {formatCalendarDate(SAMPLE_SUMMARY.asOfDate)}
                  </span>
                  <Badge variant="accent">Sample data</Badge>
                </div>
                <div className="mt-2 text-3xl leading-none font-semibold sm:text-4xl">
                  <CurrencyAmount amount={SAMPLE_SUMMARY.closingTrackedBalance} />
                </div>
                <CardDescription className="pt-1">
                  Combined across 3 active INR accounts (bank, cash, and transit card).
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 pt-4 text-xs">
                <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] pb-2.5">
                  <span className="text-[var(--muted-foreground)]">01 Dec opening balance</span>
                  <CurrencyAmount amount={SAMPLE_SUMMARY.decemberOpeningBalance} />
                </div>
                <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] pb-2.5">
                  <span className="text-[var(--muted-foreground)]">
                    Income ({SAMPLE_SUMMARY.periodLabel})
                  </span>
                  <CurrencyAmount
                    amount={SAMPLE_SUMMARY.decemberIncome}
                    variant="income"
                    showDirectionIcon
                  />
                </div>
                <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] pb-2.5">
                  <span className="text-[var(--muted-foreground)]">
                    Expenses ({SAMPLE_SUMMARY.periodLabel})
                  </span>
                  <CurrencyAmount
                    amount={SAMPLE_SUMMARY.decemberExpense}
                    variant="expense"
                    showDirectionIcon
                  />
                </div>
                <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] pb-2.5">
                  <span className="text-[var(--muted-foreground)]">
                    Net cash flow ({SAMPLE_SUMMARY.periodShortLabel})
                  </span>
                  <CurrencyAmount amount={SAMPLE_SUMMARY.decemberNetCashFlow} variant="signed" />
                </div>
                <div className="flex items-center justify-between gap-2 pt-0.5">
                  <span className="font-medium text-[var(--foreground)]">
                    Available after {"\u20B935,000"} goals
                  </span>
                  <CurrencyAmount
                    amount={SAMPLE_SUMMARY.unallocatedTrackedCash}
                    className="font-semibold"
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader>
                <Landmark className="size-5 text-[var(--primary-text)]" aria-hidden="true" />
                <CardTitle className="mt-2">All your accounts in one place</CardTitle>
                <CardDescription>
                  Track bank savings, cash, and stored-value cards together. Record UPI as a payment
                  method on your bank account and keep internal transfers separate from spending.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <SlidersHorizontal
                  className="size-5 text-[var(--primary-text)]"
                  aria-hidden="true"
                />
                <CardTitle className="mt-2">Clearer spending decisions</CardTitle>
                <CardDescription>
                  Spot categories nearing or over their monthly budget and test how a planned
                  purchase changes your remaining cash before you spend.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <PiggyBank className="size-5 text-[var(--primary-text)]" aria-hidden="true" />
                <CardTitle className="mt-2">Money set aside for goals</CardTitle>
                <CardDescription>
                  Earmark part of your existing balance for emergency reserves or upcoming plans so
                  you always see how much unallocated cash is truly free.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--border)] bg-[var(--card)] px-4 py-5 text-xs text-[var(--muted-foreground)] sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <span>CAJA · Personal Finance Management &amp; Planning</span>
          <span>INR ({"\u20B9"}) · Asia/Kolkata · MIT Licensed</span>
        </div>
      </footer>
    </div>
  );
}
