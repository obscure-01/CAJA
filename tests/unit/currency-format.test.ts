import { describe, expect, it } from "vitest";
import {
  classifyBudgetUtilization,
  decimalFromExactPaise,
  exactPaiseFromDecimal,
  formatINR,
} from "@/lib/formatting/currency";
import { formatCalendarDate } from "@/lib/formatting/date";

describe("INR currency formatting and exact decimal string helpers", () => {
  it("formats zero amounts cleanly across sign modes", () => {
    expect(formatINR("0")).toBe("\u20B90.00");
    expect(formatINR("0.00")).toBe("\u20B90.00");
    expect(formatINR("-0.00", { signDisplay: "always" })).toBe("\u20B90.00");
  });

  it("applies Indian en-IN lakh and crore digit grouping without float drift", () => {
    expect(formatINR("950.5")).toBe("\u20B9950.50");
    expect(formatINR("1250.50")).toBe("\u20B91,250.50");
    expect(formatINR("120000.00")).toBe("\u20B91,20,000.00");
    expect(formatINR("151900.00")).toBe("\u20B91,51,900.00");
    expect(formatINR("12540000.75")).toBe("\u20B91,25,40,000.75");
    expect(formatINR("9999999999999999.99")).toBe("\u20B99,99,99,99,99,99,99,999.99");
  });

  it("renders negative and explicitly signed amounts with Unicode minus U+2212", () => {
    expect(formatINR("-1200.00")).toBe("\u2212\u20B91,200.00");
    expect(formatINR("85000.00", { signDisplay: "always" })).toBe("+\u20B985,000.00");
    expect(formatINR("-53800.25", { signDisplay: "always" })).toBe("\u2212\u20B953,800.25");
  });

  it("rejects malformed or >2-decimal paise strings rather than silently rounding", () => {
    expect(() => formatINR("125.555")).toThrow();
    expect(() => formatINR("NaN")).toThrow();
    expect(() => exactPaiseFromDecimal("10.999")).toThrow();
  });

  it("preserves exact integer paise round-trips (0.10 + 0.20 == 0.30)", () => {
    const sum = exactPaiseFromDecimal("0.10") + exactPaiseFromDecimal("0.20");
    expect(decimalFromExactPaise(sum)).toBe("0.30");
  });
});

describe("Budget threshold boundary classification", () => {
  it("classifies 79.99% and strictly below 80% as ON_TRACK", () => {
    const at7999 = classifyBudgetUtilization("7999.00", "10000.00");
    expect(at7999.status).toBe("ON_TRACK");
    expect(at7999.statusLabel).toBe("On track");
    expect(at7999.utilizationLabel).toBe("79.99%");
    expect(at7999.varianceLabel).toBe("\u20B92,001.00 left");

    const belowEighty = classifyBudgetUtilization("7999.99", "10000.00");
    expect(belowEighty.status).toBe("ON_TRACK");
    expect(belowEighty.utilizationLabel).toBe("79.99%");
    expect(belowEighty.remainingAmount).toBe("2000.01");
  });

  it("distinguishes 80% Near limit from exact 100% At limit within WARNING", () => {
    const atEighty = classifyBudgetUtilization("8000.00", "10000.00");
    expect(atEighty.status).toBe("WARNING");
    expect(atEighty.isAtExactLimit).toBe(false);
    expect(atEighty.statusLabel).toBe("Near limit");
    expect(atEighty.utilizationPercent).toBe(80);
    expect(atEighty.varianceLabel).toBe("\u20B92,000.00 left");

    const atHundred = classifyBudgetUtilization("10000.00", "10000.00");
    expect(atHundred.status).toBe("WARNING");
    expect(atHundred.isAtExactLimit).toBe(true);
    expect(atHundred.statusLabel).toBe("At limit");
    expect(atHundred.utilizationPercent).toBe(100);
    expect(atHundred.clampedBarPercent).toBe(100);
    expect(atHundred.remainingAmount).toBe("0.00");
    expect(atHundred.overBudgetAmount).toBe("0.00");
    expect(atHundred.varianceLabel).toBe("\u20B90.00 left (at limit)");
  });

  it("classifies 1 paisa over limit and 115% as EXCEEDED with positive overBudgetAmount", () => {
    const onePaisaOver = classifyBudgetUtilization("10000.01", "10000.00");
    expect(onePaisaOver.status).toBe("EXCEEDED");
    expect(onePaisaOver.statusLabel).toBe("Exceeded");
    expect(onePaisaOver.utilizationLabel).toBe(">100%");
    expect(onePaisaOver.clampedBarPercent).toBe(100);
    expect(onePaisaOver.overBudgetAmount).toBe("0.01");
    expect(onePaisaOver.varianceLabel).toBe("\u20B90.01 over budget");

    const exceeded = classifyBudgetUtilization("9200.00", "8000.00", "Food & Groceries");
    expect(exceeded.status).toBe("EXCEEDED");
    expect(exceeded.utilizationPercent).toBe(115);
    expect(exceeded.utilizationLabel).toBe("115%");
    expect(exceeded.clampedBarPercent).toBe(100);
    expect(exceeded.overBudgetAmount).toBe("1200.00");
    expect(exceeded.varianceLabel).toBe("\u20B91,200.00 over budget");
    expect(exceeded.accessibleSummary).toBe(
      "Food & Groceries: 115% used, \u20B91,200.00 over budget (Exceeded)",
    );
  });

  it("rejects zero or non-positive limits to prevent division by zero", () => {
    expect(() => classifyBudgetUtilization("100.00", "0.00")).toThrow();
    expect(() => classifyBudgetUtilization("-1.00", "1000.00")).toThrow();
    const zeroSpend = classifyBudgetUtilization("0.00", "10000.00");
    expect(zeroSpend.status).toBe("ON_TRACK");
    expect(zeroSpend.utilizationLabel).toBe("0%");
  });
});

describe("Timezone-safe ISO calendar date formatting", () => {
  it("formats YYYY-MM-DD strings without UTC day shift", () => {
    expect(formatCalendarDate("2026-12-01", "full")).toBe("01 Dec 2026");
    expect(formatCalendarDate("2026-07-01", "short")).toBe("01 Jul");
  });
});
