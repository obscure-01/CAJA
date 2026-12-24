import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { CashFlowSvgChart } from "@/components/charts/cash-flow-chart";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { BudgetStatusBadge } from "@/components/shared/budget-status-badge";
import { CurrencyAmount } from "@/components/shared/currency-amount";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import type { SampleMonthlyCashFlowPoint } from "@/types/demo";

beforeAll(() => {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
});

const SAMPLE_CHART_POINTS: readonly SampleMonthlyCashFlowPoint[] = [
  {
    monthKey: "2026-12",
    monthLabel: "Dec 26*",
    periodCoverageLabel: "1–20 Dec (so far)",
    income: "85000.00",
    expense: "53800.00",
    netCashFlow: "31200.00",
    closingTrackedBalance: "151900.00",
    isProjected: false,
  },
  {
    monthKey: "2027-01",
    monthLabel: "Jan 27",
    periodCoverageLabel: "1–31 Jan (projected)",
    income: "85000.00",
    expense: "54500.00",
    netCashFlow: "30500.00",
    closingTrackedBalance: "182400.00",
    isProjected: true,
  },
];

describe("Design system financial indicators and accessible alternatives", () => {
  it("never relies on color alone for income and expense amounts", () => {
    const { container } = render(
      <div>
        <CurrencyAmount amount="85000.00" variant="income" showDirectionIcon />
        <CurrencyAmount amount="53800.00" variant="expense" showDirectionIcon />
      </div>,
    );

    expect(screen.getByText("+\u20B985,000.00")).toBeVisible();
    expect(screen.getByText("\u2212\u20B953,800.00")).toBeVisible();
    expect(container.querySelectorAll("svg")).toHaveLength(2);
  });

  it("exposes explicit text and ARIA labels for budget threshold badges", () => {
    render(
      <div>
        <BudgetStatusBadge status="ON_TRACK" />
        <BudgetStatusBadge status="WARNING" />
        <BudgetStatusBadge status="EXCEEDED" />
      </div>,
    );

    expect(screen.getByLabelText("Budget status: On track")).toHaveTextContent("On track");
    expect(screen.getByLabelText("Budget status: Near limit")).toHaveTextContent("Near limit");
    expect(screen.getByLabelText("Budget status: Exceeded")).toHaveTextContent("Exceeded");
  });

  it("renders natural user-facing demo mode disclosure without internal stage jargon", () => {
    render(<DemoModeBanner />);
    const status = screen.getByRole("status", { name: /demo mode active/i });
    expect(status).toHaveTextContent("Demo mode · Sample data");
    expect(status.textContent).not.toMatch(/Stage [1-4]|Prisma|Database not connected/i);
  });

  it("toggles an accessible tabular data companion for the SVG cash-flow chart", async () => {
    const user = userEvent.setup();
    render(
      <CashFlowSvgChart
        title="Monthly Cash Flow"
        description="Recorded and projected monthly totals"
        series={SAMPLE_CHART_POINTS}
      />,
    );

    expect(screen.getByRole("img", { name: /monthly cash flow/i })).toBeInTheDocument();
    const toggleBtn = screen.getByRole("button", { name: /view data table/i });
    expect(toggleBtn).toHaveAttribute("aria-expanded", "false");

    await user.click(toggleBtn);

    expect(screen.getByRole("button", { name: /hide data table/i })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    expect(screen.getByRole("table")).toBeVisible();
    expect(screen.getByText("Recorded")).toBeVisible();
    expect(screen.getAllByText("Projected").length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText("\u20B91,51,900.00")).toBeVisible();
    expect(screen.getByText("\u20B91,82,400.00")).toBeVisible();
  });

  it("defaults to Dark Wood theme and persists Warm Cream Paper selection in storage", async () => {
    window.localStorage.clear();
    const user = userEvent.setup();

    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>,
    );

    const toggle = await screen.findByRole("button", {
      name: /switch appearance to warm cream paper light theme/i,
    });
    await user.click(toggle);

    await waitFor(() => {
      expect(window.localStorage.getItem("caja-theme")).toBe("light");
      expect(document.documentElement.classList.contains("light")).toBe(true);
    });
  });
});
