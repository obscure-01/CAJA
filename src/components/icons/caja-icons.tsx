import * as React from "react";
import { cn } from "@/lib/utils";

interface IconProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
}

/**
 * Original CAJA cash-box emblem (20x20 viewBox, 1.5px stroke, rounded caps and joins).
 */
export function CajaMarkIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={cn("size-5 shrink-0", className)}
      {...props}
    >
      <rect
        x="2.5"
        y="5.75"
        width="15"
        height="11"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7 5.75V4.4C7 3.6268 7.6268 3 8.4 3H11.6C12.3732 3 13 3.6268 13 4.4V5.75"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M2.5 10.25H17.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <rect
        x="8.5"
        y="8.75"
        width="3"
        height="3"
        rx="0.75"
        fill="var(--background)"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function CajaLogo({ className, subtitle }: { className?: string; subtitle?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="border-primary/35 bg-primary/12 text-primary inline-flex size-8 items-center justify-center rounded-md border">
        <CajaMarkIcon className="size-4.5" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-serif text-lg font-medium tracking-wide text-[var(--foreground)]">
          CAJA
        </span>
        {subtitle ? (
          <span className="mt-0.5 text-xs text-[var(--label-accent)]">{subtitle}</span>
        ) : null}
      </span>
    </span>
  );
}

export function IncomeArrowIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={cn("size-4 shrink-0", className)}
      {...props}
    >
      <path
        d="M5.5 14.5L14.5 5.5M14.5 5.5H7.75M14.5 5.5V12.25"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ExpenseArrowIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={cn("size-4 shrink-0", className)}
      {...props}
    >
      <path
        d="M5.5 5.5L14.5 14.5M14.5 14.5H7.75M14.5 14.5V7.75"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TransferFlowIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={cn("size-4 shrink-0", className)}
      {...props}
    >
      <path
        d="M4 7H15.5M15.5 7L12.75 4.25M15.5 7L12.75 9.75M16 13H4.5M4.5 13L7.25 10.25M4.5 13L7.25 15.75"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
