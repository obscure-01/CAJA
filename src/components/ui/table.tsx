import * as React from "react";
import { cn } from "@/lib/utils";

export function Table({
  className,
  containerLabel,
  ...props
}: React.TableHTMLAttributes<HTMLTableElement> & {
  containerLabel?: string;
}) {
  return (
    <div
      role={containerLabel ? "region" : undefined}
      aria-label={containerLabel}
      tabIndex={containerLabel ? 0 : undefined}
      className="relative w-full overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]"
    >
      <table className={cn("w-full caption-bottom text-sm", className)} {...props} />
    </div>
  );
}

export function TableHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLTableSectionElement>) {
  return (
    <thead
      className={cn("border-b border-[var(--border)] bg-[var(--muted)]/55", className)}
      {...props}
    />
  );
}

export function TableBody({ className, ...props }: React.HTMLAttributes<HTMLTableSectionElement>) {
  return <tbody className={cn("[&_tr:last-child]:border-0", className)} {...props} />;
}

export function TableRow({
  className,
  selected,
  ...props
}: React.HTMLAttributes<HTMLTableRowElement> & { selected?: boolean }) {
  return (
    <tr
      data-selected={selected ? "true" : undefined}
      className={cn(
        "border-b border-[var(--border)] transition-colors hover:bg-[var(--surface-hover)]",
        selected && "border-l-2 border-l-[var(--primary)] bg-[var(--muted)]",
        className,
      )}
      {...props}
    />
  );
}

export function TableHead({ className, ...props }: React.ThHTMLAttributes<HTMLTableCellElement>) {
  return (
    <th
      className={cn(
        "h-10 px-3.5 text-left align-middle text-xs font-medium whitespace-nowrap text-[var(--foreground-secondary)]",
        className,
      )}
      {...props}
    />
  );
}

export function TableCell({ className, ...props }: React.TdHTMLAttributes<HTMLTableCellElement>) {
  return <td className={cn("px-3.5 py-3 align-middle", className)} {...props} />;
}

export function TableCaption({
  className,
  ...props
}: React.HTMLAttributes<HTMLTableCaptionElement>) {
  return (
    <caption
      className={cn("mt-3 text-left text-xs text-[var(--muted-foreground)]", className)}
      {...props}
    />
  );
}
