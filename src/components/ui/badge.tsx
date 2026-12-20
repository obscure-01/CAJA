import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-sm border px-2 py-0.5 text-xs font-medium whitespace-nowrap",
  {
    variants: {
      variant: {
        default: "border-[var(--border-strong)] bg-[var(--muted)] text-[var(--foreground)]",
        secondary: "border-[var(--border)] bg-[var(--muted)] text-[var(--foreground-secondary)]",
        outline: "border-[var(--border-strong)] bg-transparent text-[var(--foreground-secondary)]",
        positive: "border-[var(--positive)]/40 bg-[var(--positive-subtle)] text-[var(--positive)]",
        negative: "border-[var(--negative)]/40 bg-[var(--negative-subtle)] text-[var(--negative)]",
        warning: "border-[var(--warning)]/45 bg-[var(--warning-subtle)] text-[var(--warning)]",
        accent: "border-[var(--primary)]/45 bg-[var(--muted)] text-[var(--primary-text)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
