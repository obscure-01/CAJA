import * as React from "react";
import { cn } from "@/lib/utils";

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
  className,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  actions?: React.ReactNode;
  className?: string;
}) {
  return (
    <header
      className={cn(
        "flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border)] pb-5",
        className,
      )}
    >
      <div className="min-w-[min(100%,26rem)] flex-1 space-y-1.5">
        {eyebrow ? (
          <p className="text-xs font-medium text-[var(--label-accent)]">{eyebrow}</p>
        ) : null}
        <h1 className="text-2xl leading-tight font-semibold tracking-tight text-[var(--foreground)] sm:text-[26px]">
          {title}
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-[var(--muted-foreground)]">
          {description}
        </p>
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2.5">{actions}</div> : null}
    </header>
  );
}
