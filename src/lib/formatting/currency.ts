import type { BudgetHealthStatus } from "@/types/demo";

export const RUPEE_SYMBOL = "\u20B9"; // ₹
export const MINUS_SIGN = "\u2212"; // − (Unicode minus U+2212)

const DECIMAL_AMOUNT_PATTERN = /^([+-]?)(\d+)(?:\.(\d{1,2}))?$/;

export interface FormatINROptions {
  signDisplay?: "auto" | "always" | "never";
  omitZeroPaise?: boolean;
}

export type BudgetStatusLabel = "On track" | "Near limit" | "At limit" | "Exceeded";

export interface BudgetUtilizationResult {
  status: BudgetHealthStatus;
  isAtExactLimit: boolean;
  statusLabel: BudgetStatusLabel;
  utilizationPercent: number;
  utilizationLabel: string;
  clampedBarPercent: number;
  remainingAmount: string; // Signed: negative when spent > limit
  overBudgetAmount: string; // Positive excess ("1200.00") when spent > limit, else "0.00"
  varianceLabel: string; // e.g. "₹1,200.00 over budget" | "₹0.00 left (at limit)" | "₹1,500.00 left"
  accessibleSummary: string; // Agrees with visible labels
}

/**
 * Formats an exact decimal string (e.g. "151900.00", "-1200.50") into Indian Rupee presentation
 * using deterministic string-based en-IN digit grouping (lakhs/crores) with zero IEEE-754 float drift.
 */
export function formatINR(amountInput: string, options: FormatINROptions = {}): string {
  const trimmed = amountInput.trim();
  const match = DECIMAL_AMOUNT_PATTERN.exec(trimmed);

  if (!match) {
    throw new Error(`Invalid INR decimal string: "${amountInput}"`);
  }

  const rawSign = match[1] ?? "";
  const rawWhole = (match[2] ?? "0").replace(/^0+(?=\d)/, "");
  const rawPaise = (match[3] ?? "").padEnd(2, "0");

  const isZero = rawWhole === "0" && rawPaise === "00";
  const isNegative = !isZero && rawSign === "-";

  const groupedWhole = groupIndianDigits(rawWhole);
  const fractionalPart = options.omitZeroPaise && rawPaise === "00" ? "" : `.${rawPaise}`;

  const signMode = options.signDisplay ?? "auto";
  let prefix = "";
  if (signMode === "always") {
    if (isNegative) {
      prefix = MINUS_SIGN;
    } else if (!isZero) {
      prefix = "+";
    }
  } else if (signMode === "auto" && isNegative) {
    prefix = MINUS_SIGN;
  }

  return `${prefix}${RUPEE_SYMBOL}${groupedWhole}${fractionalPart}`;
}

/**
 * Converts a canonical decimal rupee string ("1250.50") into exact integer paise (125050n).
 */
export function exactPaiseFromDecimal(amountInput: string): bigint {
  const trimmed = amountInput.trim();
  const match = DECIMAL_AMOUNT_PATTERN.exec(trimmed);

  if (!match) {
    throw new Error(`Invalid INR decimal string: "${amountInput}"`);
  }

  const rawSign = match[1] ?? "";
  const whole = BigInt(match[2] ?? "0");
  const paise = BigInt((match[3] ?? "").padEnd(2, "0"));
  const totalPaise = whole * 100n + paise;

  return rawSign === "-" && totalPaise !== 0n ? -totalPaise : totalPaise;
}

/**
 * Converts exact integer paise (15190000n) back into a canonical two-decimal string ("151900.00").
 */
export function decimalFromExactPaise(paiseValue: bigint): string {
  const isNegative = paiseValue < 0n;
  const abs = isNegative ? -paiseValue : paiseValue;
  const whole = abs / 100n;
  const paise = (abs % 100n).toString().padStart(2, "0");
  return `${isNegative ? "-" : ""}${whole.toString()}.${paise}`;
}

/**
 * Classifies monthly budget health using exact integer-paise comparisons BEFORE any display rounding:
 * - < 80% -> ON_TRACK ("On track")
 * - 80% to < 100% -> WARNING ("Near limit")
 * - == 100% -> WARNING ("At limit", isAtExactLimit = true)
 * - > 100% -> EXCEEDED ("Exceeded", positive excess overBudgetAmount = spent - limit)
 */
export function classifyBudgetUtilization(
  spentAmount: string,
  limitAmount: string,
  categoryName?: string,
): BudgetUtilizationResult {
  const spentPaise = exactPaiseFromDecimal(spentAmount);
  const limitPaise = exactPaiseFromDecimal(limitAmount);

  if (limitPaise <= 0n) {
    throw new Error("Budget limit must be strictly positive.");
  }
  if (spentPaise < 0n) {
    throw new Error("Budget spent amount must be non-negative.");
  }

  const isBelowEighty = spentPaise * 100n < limitPaise * 80n;
  const isAtExactLimit = spentPaise === limitPaise;
  const isExceeded = spentPaise > limitPaise;

  let status: BudgetHealthStatus;
  let statusLabel: BudgetStatusLabel;
  if (isBelowEighty) {
    status = "ON_TRACK";
    statusLabel = "On track";
  } else if (!isExceeded) {
    status = "WARNING";
    statusLabel = isAtExactLimit ? "At limit" : "Near limit";
  } else {
    status = "EXCEEDED";
    statusLabel = "Exceeded";
  }

  const { utilizationPercent, utilizationLabel } = formatExactBudgetPercent(
    spentPaise,
    limitPaise,
    isBelowEighty,
    isExceeded,
  );

  const clampedBarPercent = isExceeded ? 100 : Math.min(100, Math.max(0, utilizationPercent));
  const remainingPaise = limitPaise - spentPaise;
  const excessPaise = isExceeded ? spentPaise - limitPaise : 0n;

  const remainingAmount = decimalFromExactPaise(remainingPaise);
  const overBudgetAmount = decimalFromExactPaise(excessPaise);

  let varianceLabel: string;
  if (isExceeded) {
    varianceLabel = `${formatINR(overBudgetAmount)} over budget`;
  } else if (isAtExactLimit) {
    varianceLabel = `${formatINR("0.00")} left (at limit)`;
  } else {
    varianceLabel = `${formatINR(remainingAmount)} left`;
  }

  const prefix = categoryName ? `${categoryName}: ` : "";
  const accessibleSummary = `${prefix}${utilizationLabel} used, ${varianceLabel} (${statusLabel})`;

  return {
    status,
    isAtExactLimit,
    statusLabel,
    utilizationPercent,
    utilizationLabel,
    clampedBarPercent,
    remainingAmount,
    overBudgetAmount,
    varianceLabel,
    accessibleSummary,
  };
}

function formatExactBudgetPercent(
  spentPaise: bigint,
  limitPaise: bigint,
  isBelowEighty: boolean,
  isExceeded: boolean,
): { utilizationPercent: number; utilizationLabel: string } {
  // Exact integer percent? (e.g. 68%, 80%, 100%, 115%)
  if ((spentPaise * 100n) % limitPaise === 0n) {
    const exactWhole = Number((spentPaise * 100n) / limitPaise);
    return { utilizationPercent: exactWhole, utilizationLabel: `${exactWhole}%` };
  }

  // Exact tenth of a percent? (e.g. 92.5%)
  if ((spentPaise * 1000n) % limitPaise === 0n) {
    const tenths = Number((spentPaise * 1000n) / limitPaise) / 10;
    return { utilizationPercent: tenths, utilizationLabel: `${tenths.toFixed(1)}%` };
  }

  // General case: compute hundredths of a percent without crossing 80% or 100% status boundaries
  const flooredBasisPoints = Number((spentPaise * 10000n) / limitPaise);

  if (isExceeded && flooredBasisPoints <= 10000) {
    // e.g. 1 paisa over ₹10,000.00 -> 100.0001%, keep strictly > 100%
    return { utilizationPercent: 100.01, utilizationLabel: ">100%" };
  }

  let safeBasisPoints = flooredBasisPoints;
  if (isBelowEighty && safeBasisPoints >= 8000) {
    safeBasisPoints = 7999;
  } else if (!isExceeded && safeBasisPoints >= 10000) {
    safeBasisPoints = 9999;
  }

  const numeric = safeBasisPoints / 100;
  const formatted = numeric.toFixed(2).replace(/0$/, "");
  return { utilizationPercent: numeric, utilizationLabel: `${formatted}%` };
}

function groupIndianDigits(digits: string): string {
  if (digits.length <= 3) {
    return digits;
  }

  const lastThree = digits.slice(-3);
  const leading = digits.slice(0, -3);
  const pairs: string[] = [];

  for (let i = leading.length; i > 0; i -= 2) {
    const start = Math.max(0, i - 2);
    pairs.unshift(leading.slice(start, i));
  }

  return `${pairs.join(",")},${lastThree}`;
}
