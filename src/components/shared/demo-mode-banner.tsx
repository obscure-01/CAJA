import { Info } from "lucide-react";
import { cn } from "@/lib/utils";

export function DemoModeBanner({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <div
      role="status"
      aria-label="Demo mode active using sample data"
      className={cn(
        "inline-flex flex-wrap items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--muted)] px-3 py-1.5 text-xs text-[var(--foreground)]",
        className,
      )}
    >
      <Info className="size-3.5 shrink-0 text-[var(--primary-text)]" aria-hidden="true" />
      <span className="font-medium">Demo mode · Sample data</span>
      {!compact ? (
        <span className="text-[var(--muted-foreground)]">
          Showing reconciled INR sample records. Changes are not saved.
        </span>
      ) : null}
    </div>
  );
}
