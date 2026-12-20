import fs from "node:fs";
import path from "node:path";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import nextConfig from "../../next.config";
import { CurrencyAmount } from "@/components/shared/currency-amount";

describe("Security headers, CSS token invariants, and large/long content resilience", () => {
  it("configures defensive HTTP headers and disables X-Powered-By in next.config.ts", async () => {
    expect(nextConfig.poweredByHeader).toBe(false);
    expect(nextConfig.reactStrictMode).toBe(true);
    expect(typeof nextConfig.headers).toBe("function");

    const rules = await nextConfig.headers!();
    expect(rules).toHaveLength(1);
    const headerMap = new Map(rules[0]!.headers.map((h) => [h.key, h.value]));

    expect(headerMap.get("X-Content-Type-Options")).toBe("nosniff");
    expect(headerMap.get("X-Frame-Options")).toBe("DENY");
    expect(headerMap.get("Referrer-Policy")).toBe("strict-origin-when-cross-origin");
    expect(headerMap.get("Permissions-Policy")).toContain("payment=()");
    expect(headerMap.get("Content-Security-Policy")).toContain("frame-ancestors 'none'");
  });

  it("enforces calibrated dark/light CSS tokens and prefers-reduced-motion rules in globals.css", () => {
    const cssPath = path.resolve(process.cwd(), "src/app/globals.css");
    const css = fs.readFileSync(cssPath, "utf8").toLowerCase();

    expect(css).toContain("--border-strong: #8a6343");
    expect(css).toContain("--muted: #e8dec8");
    expect(css).toContain("--surface-hover: #dfd3b8");
    expect(css).toContain("--primary-text: #78440a");
    expect(css).not.toContain("#eae0ca");
    expect(css).toContain("prefers-reduced-motion: reduce");
  });

  it("renders multi-crore INR amounts and long merchant labels without losing nowrap/truncate safeguards", () => {
    const longMerchant =
      "Sri Venkateshwara Suprabhatam Super Speciality Diagnostics and Preventive Healthcare Center Indiranagar Bengaluru";

    render(
      <div className="flex max-w-xs items-start justify-between gap-3">
        <span data-testid="merchant" className="min-w-0 truncate">
          {longMerchant}
        </span>
        <CurrencyAmount
          data-testid="large-inr"
          amount="12540000.75"
          variant="expense"
          showDirectionIcon
        />
      </div>,
    );

    const amountEl = screen.getByTestId("large-inr");
    expect(amountEl).toHaveTextContent("\u2212\u20B91,25,40,000.75");
    expect(amountEl.className).toContain("whitespace-nowrap");
    expect(amountEl.className).toContain("tabular-nums");
    expect(screen.getByTestId("merchant").className).toContain("truncate");
  });
});
