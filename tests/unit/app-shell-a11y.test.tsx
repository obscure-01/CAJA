import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeAll, describe, expect, it, vi } from "vitest";
import LoginPage from "@/app/(auth)/login/page";
import { AppShell } from "@/components/layout/app-shell";
import { AccountsWorkspace, TransferPreviewDialog } from "@/features/accounts/accounts-workspace";
import { OnboardingStepper } from "@/features/accounts/onboarding-stepper";
import { BudgetsWorkspace } from "@/features/budgets/budgets-workspace";
import { TransactionsWorkspace } from "@/features/transactions/transactions-workspace";

let mockedPathname = "/budgets";

vi.mock("next/navigation", () => ({
  usePathname: () => mockedPathname,
}));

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

describe("Application shell accessibility, focus restoration, and interactive workflows", () => {
  it("marks the active route with aria-current='page', exposes skip link, and shows demo disclosure", () => {
    mockedPathname = "/budgets";
    const { container } = render(
      <AppShell>
        <h1>Budgets View</h1>
      </AppShell>,
    );

    const skipLink = screen.getByRole("link", { name: /skip to main content/i });
    expect(skipLink).toHaveAttribute("href", "#main-content");

    const primaryNav = screen.getByRole("navigation", { name: /primary navigation/i });
    expect(primaryNav).toBeInTheDocument();

    const activeLinks = screen
      .getAllByRole("link", { name: /budgets/i })
      .filter((el) => el.getAttribute("aria-current") === "page");
    expect(activeLinks.length).toBeGreaterThanOrEqual(1);

    expect(screen.getAllByText(/Demo mode · Sample data/i).length).toBeGreaterThanOrEqual(1);
    expect(container.textContent).not.toMatch(/Stage [1-4]|Database not connected/i);
  });

  it("opens the mobile navigation drawer via keyboard and restores focus on Escape", async () => {
    mockedPathname = "/dashboard";
    const user = userEvent.setup();
    render(
      <AppShell>
        <h1>Dashboard View</h1>
      </AppShell>,
    );

    const menuTrigger = screen.getByRole("button", { name: /open navigation menu/i });
    menuTrigger.focus();
    expect(menuTrigger).toHaveFocus();

    await user.keyboard("{Enter}");
    expect(
      await screen.findByRole("navigation", { name: /mobile drawer navigation/i }),
    ).toBeVisible();

    await user.keyboard("{Escape}");
    await waitFor(() => {
      expect(screen.queryByRole("navigation", { name: /mobile drawer navigation/i })).toBeNull();
      expect(menuTrigger).toHaveFocus();
    });
  });

  it("restores focus when closing the transfer preview dialog and switches active/archived tabs", async () => {
    const user = userEvent.setup();
    render(
      <div>
        <TransferPreviewDialog />
        <AccountsWorkspace />
      </div>,
    );

    const dialogTrigger = screen.getByRole("button", { name: /preview transfer/i });
    dialogTrigger.focus();
    await user.keyboard("{Enter}");

    expect(await screen.findByRole("dialog")).toBeVisible();
    expect(
      screen.getByRole("button", { name: /record transfer \(preview only\)/i }),
    ).toBeDisabled();

    await user.keyboard("{Escape}");
    await waitFor(() => {
      expect(screen.queryByRole("dialog")).toBeNull();
      expect(dialogTrigger).toHaveFocus();
    });

    const archivedTab = screen.getByRole("tab", { name: /archived \(1\)/i });
    await user.click(archivedTab);
    expect(await screen.findByText("Old Campus Savings")).toBeVisible();
  });

  it("supports interactive onboarding step transitions, budget attention filters, and transaction inspection", async () => {
    const user = userEvent.setup();

    const { unmount: unmountOnboarding } = render(<OnboardingStepper />);
    await user.click(screen.getByRole("button", { name: /next: first account/i }));
    expect(await screen.findByText(/Set your first account and opening balance/i)).toBeVisible();
    unmountOnboarding();

    const { unmount: unmountBudgets } = render(<BudgetsWorkspace />);
    expect(screen.getByText("\u20B939,300.00")).toBeVisible();
    expect(screen.getByText("\u20B914,500.00")).toBeVisible();
    await user.click(screen.getByRole("tab", { name: /needs attention \(3\)/i }));
    expect(screen.queryByText("Utilities & Bills")).toBeNull();
    expect(screen.getByText("Food & Groceries")).toBeVisible();
    unmountBudgets();

    render(<TransactionsWorkspace />);
    const inspectButtons = screen.getAllByRole("button", {
      name: /inspect transaction supermarket monthly provisions/i,
    });
    const inspectBtn = inspectButtons[inspectButtons.length - 1]!;
    inspectBtn.focus();
    await user.keyboard("{Enter}");
    expect(await screen.findByText(/Included in monthly category limit/i)).toBeVisible();
    await user.keyboard("{Escape}");
    await waitFor(() => {
      expect(inspectBtn).toHaveFocus();
    });
  });

  it("renders disabled OAuth controls on /login without fake authentication", () => {
    const { container } = render(<LoginPage />);
    expect(screen.getByText(/Sign-in unavailable in demo/i)).toBeVisible();
    expect(screen.getByRole("button", { name: /continue with google/i })).toBeDisabled();
    expect(screen.getByRole("button", { name: /continue with github/i })).toBeDisabled();
    expect(container.querySelector("input[type='password']")).toBeNull();
  });
});
