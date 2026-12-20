import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { CurrencyAmount } from "@/components/shared/currency-amount";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export const metadata: Metadata = {
  title: "Import CSV",
};

const SAMPLE_CSV_PREVIEW = [
  {
    line: 1,
    date: "19 Dec 2026",
    rawNarration: "POS/448129/SUPERMARKET MONTHLY PROVISIONS",
    amount: "2200.00",
    direction: "EXPENSE" as const,
    suggestedCategory: "Food & Groceries",
    reviewStatus: "Duplicate match (already recorded)",
  },
  {
    line: 2,
    date: "20 Dec 2026",
    rawNarration: "UPI/901182/BOOKWORM CHURCH STREET",
    amount: "640.00",
    direction: "EXPENSE" as const,
    suggestedCategory: "Education & Books",
    reviewStatus: "Ready for review",
  },
  {
    line: 3,
    date: "20 Dec 2026",
    rawNarration: "UPI/901245/REFUND ORDER 7741",
    amount: "320.00",
    direction: "INCOME" as const,
    suggestedCategory: "Needs manual review (possible refund)",
    reviewStatus: "Unclassified",
  },
] as const;

export default function ImportsPreviewPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Data & Settings · Preview"
        title="Import CSV"
        description="Preview how bank statement CSV columns are mapped, checked for duplicates, and reviewed before adding transactions to an account."
        actions={
          <Button variant="outline" size="sm" disabled className="min-h-11">
            Select CSV file (Coming soon)
          </Button>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { step: "1. Select file", detail: "CSV statements up to 2 MB / 1,000 rows per batch." },
          { step: "2. Map columns", detail: "Date, description, and debit/credit columns." },
          {
            step: "3. Review matches",
            detail: "Spot possible duplicates and unclassified rows before saving.",
          },
          {
            step: "4. Confirm batch",
            detail: "Save reviewed rows together without altering earlier dates.",
          },
        ].map((item) => (
          <Card key={item.step}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">{item.step}</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-[var(--muted-foreground)]">
              {item.detail}
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-2">
          <div className="space-y-1">
            <CardTitle>Sample Statement Review Queue (HDFC Savings Account)</CardTitle>
            <CardDescription>
              Preview only: CSV upload is disabled in this demo. Candidate duplicates pause for your
              confirmation before affecting balances.
            </CardDescription>
          </div>
          <Badge variant="accent">Preview only</Badge>
        </CardHeader>
        <CardContent className="px-0 pb-2">
          <Table containerLabel="Sample CSV review queue">
            <TableHeader>
              <TableRow>
                <TableHead>Row</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Statement narration</TableHead>
                <TableHead>Suggested category</TableHead>
                <TableHead>Review state</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {SAMPLE_CSV_PREVIEW.map((row) => (
                <TableRow key={row.line}>
                  <TableCell className="font-mono text-xs text-[var(--muted-foreground)]">
                    #{row.line}
                  </TableCell>
                  <TableCell className="font-mono text-xs whitespace-nowrap">{row.date}</TableCell>
                  <TableCell className="font-mono text-xs text-[var(--foreground)]">
                    {row.rawNarration}
                  </TableCell>
                  <TableCell className="text-xs text-[var(--foreground-secondary)]">
                    {row.suggestedCategory}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        row.reviewStatus.startsWith("Duplicate")
                          ? "warning"
                          : row.reviewStatus === "Unclassified"
                            ? "outline"
                            : "positive"
                      }
                    >
                      {row.reviewStatus}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <CurrencyAmount
                      amount={row.amount}
                      variant={row.direction === "INCOME" ? "income" : "expense"}
                    />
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
