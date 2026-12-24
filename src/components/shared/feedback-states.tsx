import * as React from "react";
import { AlertCircle, Inbox } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <Card className="border-dashed border-[var(--border-strong)]">
      <CardContent className="flex flex-col items-center justify-center py-10 text-center">
        <span className="mb-3 inline-flex size-10 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--muted)] text-[var(--label-accent)]">
          <Inbox className="size-5" aria-hidden="true" />
        </span>
        <h3 className="text-sm font-semibold text-[var(--foreground)]">{title}</h3>
        <p className="mt-1.5 max-w-md text-xs leading-relaxed text-[var(--muted-foreground)]">
          {description}
        </p>
        {action ? <div className="mt-4">{action}</div> : null}
      </CardContent>
    </Card>
  );
}

export function ErrorState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <Card role="alert" className="border-[var(--negative)]/45 bg-[var(--negative-subtle)]/35">
      <CardContent className="flex flex-col items-center justify-center py-10 text-center">
        <span className="mb-3 inline-flex size-10 items-center justify-center rounded-md border border-[var(--negative)]/40 bg-[var(--negative-subtle)] text-[var(--negative)]">
          <AlertCircle className="size-5" aria-hidden="true" />
        </span>
        <h3 className="text-sm font-semibold text-[var(--foreground)]">{title}</h3>
        <p className="mt-1.5 max-w-md text-xs leading-relaxed text-[var(--muted-foreground)]">
          {description}
        </p>
        {action ? <div className="mt-4">{action}</div> : null}
      </CardContent>
    </Card>
  );
}

export function LedgerLoadingSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div
      role="status"
      aria-label="Loading ledger records"
      className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-4"
    >
      <div className="space-y-3">
        {Array.from({ length: rows }).map((_, index) => (
          <div
            key={index}
            className="flex items-center justify-between gap-4 border-b border-[var(--border)] pb-3 last:border-0 last:pb-0"
          >
            <div className="flex flex-col gap-1.5">
              <Skeleton className="h-4 w-40 sm:w-56" />
              <Skeleton className="h-3 w-28" />
            </div>
            <Skeleton className="h-4 w-24" />
          </div>
        ))}
      </div>
      <span className="sr-only">Loading ledger records</span>
    </div>
  );
}
