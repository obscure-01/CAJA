"use client";

import * as React from "react";
import { Progress as ProgressPrimitive } from "radix-ui";
import type { BudgetHealthStatus } from "@/types/demo";
import { cn } from "@/lib/utils";

export function Progress({
  value = 0,
  status = "ON_TRACK",
  className,
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root> & {
  value?: number;
  status?: BudgetHealthStatus;
}) {
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <ProgressPrimitive.Root
      value={clamped}
      className={cn(
        "relative h-2.5 w-full overflow-hidden rounded-sm border border-[var(--border)] bg-[var(--muted)]",
        className,
      )}
      {...props}
    >
      <ProgressPrimitive.Indicator
        className={cn(
          "h-full transition-transform",
          status === "ON_TRACK" && "bg-[var(--primary)]",
          status === "WARNING" && "bg-[var(--warning)]",
          status === "EXCEEDED" && "bg-[var(--negative)]",
        )}
        style={{ transform: `translateX(-${100 - clamped}%)` }}
      />
    </ProgressPrimitive.Root>
  );
}
