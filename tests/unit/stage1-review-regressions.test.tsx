import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import DashboardPage from "@/app/(app)/dashboard/page";
import ForecastingPreviewPage from "@/app/(app)/forecasting/page";
import InsightsPreviewPage from "@/app/(app)/insights/page";
import RecurringPreviewPage from "@/app/(app)/recurring/page";
import ReportsPreviewPage from "@/app/(app)/reports/page";
import SimulatorPreviewPage from "@/app/(app)/simulator/page";
import LandingPage from "@/app/(marketing)/page";
import { CashFlowSvgChart } from "@/components/charts/cash-flow-chart";
import { BudgetsWorkspace } from "@/features/budgets/budgets-workspace";
import {
  computeIllustrativePurchaseScenario,
  getActiveSampleAccounts,
  getOccurrenceDueStatus,
  getSortedUpcomingCommitments,
  SAMPLE_ACCOUNTS,
  SAMPLE_CASH_FLOW_SERIES,
  SAMPLE_GOALS,
  SAMPLE_RECURRING,
  SAMPLE_TRANSACTIONS,
  SAMPLE_TRANSFERS,
} from "@/features/demo-data/sample-ledger";
import { TransactionsWorkspace } from "@/features/transactions/transactions-workspace";
import {
  classifyBudgetUtilization,
  decimalFromExactPaise,
  exactPaiseFromDecimal,
  formatINR,
} from "@/lib/formatting/currency";

describe("Stage 1 review regressions (F01–F06 & shared financial verification)", () => {
  it("F01: shows '₹1,200.00 over budget' without double-negative, clamps bar at 100%, aligns ARIA descriptions, and keeps negative outflow signs", () => {
    const exactHundred = classifyBudgetUtilization("10000.00", "10000.00", "Test Limit");
    const onePaisaOver = classifyBudgetUtilization("10000.01", "10000.00", "Test Limit");
    expect(exactHundred.status).toBe("WARNING");
    expect(exactHundred.isAtExactLimit).toBe(true);
    expect(exactHundred.statusLabel).toBe("At limit");
    expect(onePaisaOver.status).toBe("EXCEEDED");
    expect(onePaisaOver.overBudgetAmount).toBe("0.01");

    const { unmount } = render(<DashboardPage />);
    expect(screen.getByText("\u20B91,200.00 over budget")).toBeVisible();
    const dashBar = screen.getByRole("progressbar", {
      name: /Food & Groceries: 115% used, ₹1,200\.00 over budget \(Exceeded\)/i,
    });
    expect(dashBar).toHaveAttribute("aria-valuenow", "100");
    // Preserve minus sign on actual ledger outflow rows
    expect(screen.getAllByText("\u2212\u20B92,200.00").length).toBeGreaterThanOrEqual(1);
    unmount();

    render(<BudgetsWorkspace />);
    expect(screen.getByText("\u20B91,200.00 over budget")).toBeVisible();
    const budgetBar = screen.getByRole("progressbar", {
      name: /Food & Groceries: 115% used, ₹1,200\.00 over budget \(Exceeded\)/i,
    });
    expect(budgetBar).toHaveAttribute("aria-valuenow", "100");
    expect(screen.getByText("115%")).toBeVisible();
  });

  it("F02: sorts upcoming payments chronologically across 2026->2027 without mutating SAMPLE_RECURRING and handles same-day, overdue, confirmed, and skipped states", () => {
    const snapshotBefore = SAMPLE_RECURRING.map((item) => item.id);
    const sorted = getSortedUpcomingCommitments();
    expect(sorted.map((item) => item.nextDueDate)).toEqual([
      "2026-12-31",
      "2027-01-01",
      "2027-01-03",
      "2027-01-07",
    ]);
    expect(SAMPLE_RECURRING.map((item) => item.id)).toEqual(snapshotBefore);

    expect(getOccurrenceDueStatus("2026-12-31", "2026-12-20")).toEqual({
      code: "UPCOMING",
      label: "Upcoming",
      awaitingConfirmation: false,
    });
    expect(getOccurrenceDueStatus("2026-12-20", "2026-12-20")).toEqual({
      code: "DUE_TODAY",
      label: "Due today",
      awaitingConfirmation: true,
    });
    expect(getOccurrenceDueStatus("2026-12-19", "2026-12-20")).toEqual({
      code: "OVERDUE",
      label: "Overdue",
      awaitingConfirmation: true,
    });
    expect(getOccurrenceDueStatus("2026-12-19", "2026-12-20", "CONFIRMED")).toEqual({
      code: "CONFIRMED",
      label: "Confirmed",
      awaitingConfirmation: false,
    });
    expect(getOccurrenceDueStatus("2026-12-20", "2026-12-20", "SKIPPED")).toEqual({
      code: "SKIPPED",
      label: "Skipped",
      awaitingConfirmation: false,
    });

    const { unmount } = render(<DashboardPage />);
    const upcomingHeading = screen.getByRole("heading", { name: /next scheduled payments/i });
    const card = upcomingHeading.closest("div")?.parentElement?.parentElement ?? document.body;
    const text = card.textContent ?? "";

    const idxDec31 = text.indexOf("31 Dec 2026");
    const idxJan01 = text.indexOf("01 Jan 2027");
    const idxJan03 = text.indexOf("03 Jan 2027");
    const idxJan07 = text.indexOf("07 Jan 2027");

    expect(idxDec31).toBeGreaterThan(-1);
    expect(idxDec31).toBeLessThan(idxJan01);
    expect(idxJan01).toBeLessThan(idxJan03);
    expect(idxJan03).toBeLessThan(idxJan07);
    expect(within(card as HTMLElement).queryByText(/awaiting confirmation/i)).toBeNull();
    expect(within(card as HTMLElement).getAllByText("Upcoming")).toHaveLength(4);
    unmount();

    const { container } = render(<RecurringPreviewPage />);
    const pageText = container.textContent ?? "";
    expect(pageText.indexOf("31 Dec 2026")).toBeLessThan(pageText.indexOf("01 Jan 2027"));
  });

  it("F03: scopes transaction & transfer counts dynamically from active search/account filters, finds transfers from either side, clears filters, and supports keyboard details drawer", async () => {
    const user = userEvent.setup();
    render(<TransactionsWorkspace />);

    expect(screen.getByRole("tab", { name: /income & expenses \(17\)/i })).toBeVisible();
    expect(screen.getByRole("tab", { name: /^income \(2\)$/i })).toBeVisible();
    expect(screen.getByRole("tab", { name: /^expenses \(15\)$/i })).toBeVisible();
    expect(screen.getByRole("tab", { name: /^transfers \(2\)$/i })).toBeVisible();
    expect(screen.queryByRole("tab", { name: /all entries/i })).toBeNull();
    expect(
      screen.getByRole("heading", { name: /income & expenses · 1–20 Dec 2026 \(17\)/i }),
    ).toBeVisible();

    // Combined account scope + search filter updates counts & transfers from either side
    const accountSelect = screen.getByRole("combobox", { name: /filter by account/i });
    await user.click(accountSelect);
    await user.click(await screen.findByRole("option", { name: "Physical Cash" }));
    expect(screen.getByRole("tab", { name: /income & expenses \(4\)/i })).toBeVisible();
    expect(screen.getByRole("tab", { name: /^income \(0\)$/i })).toBeVisible();
    expect(screen.getByRole("tab", { name: /^expenses \(4\)$/i })).toBeVisible();
    expect(screen.getByRole("tab", { name: /^transfers \(1\)$/i })).toBeVisible();
    await user.click(screen.getByRole("tab", { name: /^transfers \(1\)$/i }));
    expect(screen.getByText("ATM Cash Withdrawal")).toBeVisible();

    // Switch back to All active accounts & Income & expenses tab, then search "Metro"
    await user.click(screen.getByRole("combobox", { name: /filter by account/i }));
    await user.click(await screen.findByRole("option", { name: "All active accounts" }));
    await user.click(screen.getByRole("tab", { name: /income & expenses \(17\)/i }));

    // Search filter narrows both transaction tabs and transfer count dynamically
    const searchInput = screen.getByLabelText(/search description, category, or payment method/i);
    await user.type(searchInput, "Metro");
    expect(screen.getByRole("tab", { name: /income & expenses \(1\)/i })).toBeVisible();
    expect(screen.getByRole("tab", { name: /^income \(0\)$/i })).toBeVisible();
    expect(screen.getByRole("tab", { name: /^expenses \(1\)$/i })).toBeVisible();
    expect(screen.getByRole("tab", { name: /^transfers \(1\)$/i })).toBeVisible();
    expect(
      screen.getByRole("heading", { name: /income & expenses · 1–20 Dec 2026 \(1\)/i }),
    ).toBeVisible();

    // Switch to Transfers tab: destination transfer (HDFC -> Metro) appears under Metro query
    await user.click(screen.getByRole("tab", { name: /^transfers \(1\)$/i }));
    expect(screen.getByText("Metro Card Top-Up")).toBeVisible();
    expect(screen.queryByText("ATM Cash Withdrawal")).toBeNull();

    // Filter to non-matching query checks consistent 0 counts and empty-results recovery
    await user.clear(searchInput);
    await user.type(searchInput, "nonexistent-merchant-xyz");
    expect(screen.getByRole("tab", { name: /income & expenses \(0\)/i })).toBeVisible();
    expect(screen.getByRole("tab", { name: /^transfers \(0\)/i })).toBeVisible();
    expect(screen.getByText(/no matching transfers/i)).toBeVisible();

    // Clear filters restores full scope
    const clearBtns = screen.getAllByRole("button", { name: /clear filters/i });
    await user.click(clearBtns[0]!);
    expect(screen.getByRole("tab", { name: /income & expenses \(17\)/i })).toBeVisible();
    expect(screen.getByRole("tab", { name: /^transfers \(2\)/i })).toBeVisible();

    // Open a row by keyboard Enter and close with Escape
    const inspectButtons = screen.getAllByRole("button", {
      name: /inspect transaction supermarket monthly provisions/i,
    });
    const rowInspectBtn = inspectButtons[inspectButtons.length - 1]!;
    rowInspectBtn.focus();
    await user.keyboard("{Enter}");
    expect(await screen.findByText(/sample receipt note linked/i)).toBeVisible();
    await user.keyboard("{Escape}");
    await waitFor(() => {
      expect(rowInspectBtn).toHaveFocus();
    });
  });

  it("F04: traces forecast numbers cleanly and checks simulator single-subtraction without mutating fixtures", () => {
    const { container: forecastContainer, unmount } = render(<ForecastingPreviewPage />);
    const forecastText = forecastContainer.textContent ?? "";
    expect(forecastText).not.toContain("1,34,900");
    expect(forecastText).not.toMatch(/no negative days/i);
    expect(forecastText).not.toMatch(/7, 30, and 90/i);
    expect(forecastText).toContain("1–31 Jan 2027");
    expect(forecastText).toContain("78,000.00");
    expect(forecastText).toContain("7,000.00");
    expect(forecastText).toContain("21,350.00");
    expect(forecastText).toContain("33,150.00");
    expect(forecastText).toContain("30,500.00");
    expect(forecastText).toContain("1,82,400.00");
    expect(forecastText).toMatch(/31 Dec 2026/);
    unmount();

    const goalsBefore = SAMPLE_GOALS.map((g) => g.reservedAmount);
    const accountsBefore = SAMPLE_ACCOUNTS.map((a) => a.currentTrackedBalance);
    const scenario = computeIllustrativePurchaseScenario("18000.00");

    expect(scenario.afterPurchaseTrackedBalance).toBe("133900.00");
    expect(scenario.afterPurchaseAfterGoals).toBe("98900.00");
    expect(scenario.afterPurchaseJanuaryClosing).toBe("164400.00");
    expect(SAMPLE_GOALS.map((g) => g.reservedAmount)).toEqual(goalsBefore);
    expect(SAMPLE_ACCOUNTS.map((a) => a.currentTrackedBalance)).toEqual(accountsBefore);

    const { container: simContainer } = render(<SimulatorPreviewPage />);
    const simText = simContainer.textContent ?? "";
    expect(simText).toContain("1,33,900.00");
    expect(simText).toContain("98,900.00");
    expect(simText).toContain("1,64,400.00");
  });

  it("F05: frames December metrics honestly as 1–20 Dec / December so far and removes false -₹9,800 improvement claim", () => {
    const { container, unmount } = render(<InsightsPreviewPage />);
    const text = container.textContent ?? "";
    expect(text).toMatch(/1–20 Dec 2026/);
    expect(text).toMatch(/December so far/i);
    expect(text).toContain("36.7%");
    expect(text).toContain("63,600.00");
    expect(text).not.toContain("9,800.00");
    unmount();

    render(
      <CashFlowSvgChart
        title="Chart Verification"
        description="Period labels check"
        series={SAMPLE_CASH_FLOW_SERIES}
        defaultShowTable
      />,
    );
    expect(screen.getByText("1–20 Dec (so far)")).toBeVisible();
    expect(screen.getByText("1–31 Jan (projected)")).toBeVisible();
  });

  it("F06: scopes Reports active account rows by account membership, excluding Old Campus Savings while retaining its archived status in Accounts", () => {
    const activeIds = getActiveSampleAccounts().map((a) => a.id);
    expect(activeIds).toEqual(["acc-hdfc", "acc-cash", "acc-metro"]);
    expect(activeIds).not.toContain("acc-campus-archived");

    render(<ReportsPreviewPage />);
    const activeSection = screen.getByTestId("reports-active-accounts");
    expect(within(activeSection).getByText("HDFC Savings Account")).toBeVisible();
    expect(within(activeSection).getByText("Physical Cash")).toBeVisible();
    expect(within(activeSection).getByText("Metro & Transit Card")).toBeVisible();
    expect(within(activeSection).queryByText("Old Campus Savings")).toBeNull();

    const archivedSection = screen.getByTestId("reports-archived-accounts");
    expect(within(archivedSection).getByText(/Old Campus Savings/i)).toBeVisible();
  });

  it("independently recomputes all acceptance figures from raw fixtures and verifies Landing + Overview + Chart table agree", () => {
    const sumPaise = (vals: readonly string[]) =>
      vals.reduce((acc, v) => acc + exactPaiseFromDecimal(v), 0n);

    const opening = sumPaise(SAMPLE_ACCOUNTS.map((a) => a.decemberOpeningBalance));
    const income = sumPaise(
      SAMPLE_TRANSACTIONS.filter((t) => t.direction === "INCOME").map((t) => t.amount),
    );
    const budgetedExp = sumPaise(
      SAMPLE_TRANSACTIONS.filter((t) => t.direction === "EXPENSE" && t.isBudgetedCategory).map(
        (t) => t.amount,
      ),
    );
    const unbudgetedExp = sumPaise(
      SAMPLE_TRANSACTIONS.filter((t) => t.direction === "EXPENSE" && !t.isBudgetedCategory).map(
        (t) => t.amount,
      ),
    );
    const totalExp = budgetedExp + unbudgetedExp;
    const netFlow = income - totalExp;
    const closingFromRows = opening + netFlow;

    const activeAccountSum = sumPaise(
      SAMPLE_ACCOUNTS.filter((a) => a.status === "ACTIVE").map((a) => a.currentTrackedBalance),
    );
    const transferEffect =
      sumPaise(SAMPLE_TRANSFERS.map((tr) => tr.amount)) -
      sumPaise(SAMPLE_TRANSFERS.map((tr) => tr.amount));
    const goalsTotal = sumPaise(SAMPLE_GOALS.map((g) => g.reservedAmount));
    const unallocated = closingFromRows - goalsTotal;

    expect(decimalFromExactPaise(opening)).toBe("120700.00");
    expect(decimalFromExactPaise(income)).toBe("85000.00");
    expect(decimalFromExactPaise(budgetedExp)).toBe("39300.00");
    expect(decimalFromExactPaise(unbudgetedExp)).toBe("14500.00");
    expect(decimalFromExactPaise(totalExp)).toBe("53800.00");
    expect(decimalFromExactPaise(netFlow)).toBe("31200.00");
    expect(decimalFromExactPaise(closingFromRows)).toBe("151900.00");
    expect(activeAccountSum + transferEffect).toBe(closingFromRows);
    expect(decimalFromExactPaise(goalsTotal)).toBe("35000.00");
    expect(decimalFromExactPaise(unallocated)).toBe("116900.00");

    const { unmount } = render(<LandingPage />);
    expect(screen.getByText(formatINR(decimalFromExactPaise(closingFromRows)))).toBeVisible();
    expect(screen.getByText(formatINR(decimalFromExactPaise(unallocated)))).toBeVisible();
    unmount();

    render(<DashboardPage />);
    expect(screen.getByText(formatINR(decimalFromExactPaise(closingFromRows)))).toBeVisible();
    expect(screen.getByText(formatINR(decimalFromExactPaise(unallocated)))).toBeVisible();
    expect(screen.getByText(`+${formatINR(decimalFromExactPaise(netFlow))}`)).toBeVisible();
  });
});
