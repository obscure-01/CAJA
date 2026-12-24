import * as React from "react";
import { ExpenseArrowIcon, IncomeArrowIcon } from "@/components/icons/caja-icons";
import { formatINR } from "@/lib/formatting/currency";
import { cn } from "@/lib/utils";

export type AmountVariant = "neutral" | "income" | "expense" | "signed";

export interface CurrencyAmountProps extends React.HTMLAttributes<HTMLSpanElement> {
  amount: string;
  variant?: AmountVariant;
  showDirectionIcon?: boolean;
  omitZeroPaise?: boolean;
}

/**
 * Renders INR financial amounts in DM Mono with tabular figures and explicit non-color signals.
 * Income and expense states pair semantic color with explicit '+' / '−' signs and optional directional glyphs.
 */
export function CurrencyAmount({
  amount,
  variant = "neutral",
  showDirectionIcon = false,
  omitZeroPaise = false,
  className,
  ...props
}: CurrencyAmountProps) {
  let formattedText: string;

  if (variant === "income") {
    const cleanMagnitude = amount.trim().replace(/^[+-]/, "");
    formattedText = formatINR(cleanMagnitude, {
      signDisplay: "always",
      omitZeroPaise,
    });
  } else if (variant === "expense") {
    const cleanMagnitude = amount.trim().replace(/^[+-]/, "");
    formattedText = formatINR(`-${cleanMagnitude}`, {
      signDisplay: "always",
      omitZeroPaise,
    });
  } else if (variant === "signed") {
    formattedText = formatINR(amount, {
      signDisplay: "always",
      omitZeroPaise,
    });
  } else {
    formattedText = formatINR(amount, {
      signDisplay: "auto",
      omitZeroPaise,
    });
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 font-mono whitespace-nowrap tabular-nums",
        variant === "income" && "text-[var(--positive)]",
        variant === "expense" && "text-[var(--negative)]",
        variant === "neutral" && "text-[var(--foreground)]",
        variant === "signed" &&
          (formattedText.startsWith("+")
            ? "text-[var(--positive)]"
            : formattedText.startsWith("\u2212")
              ? "text-[var(--negative)]"
              : "text-[var(--foreground)]"),
        className,
      )}
      {...props}
    >
      {showDirectionIcon && variant === "income" ? <IncomeArrowIcon className="size-3.5" /> : null}
      {showDirectionIcon && variant === "expense" ? (
        <ExpenseArrowIcon className="size-3.5" />
      ) : null}
      <span>{formattedText}</span>
    </span>
  );
}
