import { describe, expect, it } from "vitest";
import {
  SAMPLE_ACCOUNTS,
  SAMPLE_BUDGETS,
  SAMPLE_CASH_FLOW_SERIES,
  SAMPLE_GOALS,
  SAMPLE_SUMMARY,
  SAMPLE_TRANSACTIONS,
  SAMPLE_TRANSFERS,
  SAMPLE_UNBUDGETED_CATEGORIES,
} from "@/features/demo-data/sample-ledger";
import { decimalFromExactPaise, exactPaiseFromDecimal } from "@/lib/formatting/currency";

const sumPaise = (values: readonly string[]) =>
  values.reduce((acc, value) => acc + exactPaiseFromDecimal(value), 0n);

describe("Synthetic Indian sample ledger reconciliation", () => {
  it("reconciles December opening, income, expenses, net flow, and closing balance from individual rows", () => {
    const decOpening = sumPaise(SAMPLE_ACCOUNTS.map((a) => a.decemberOpeningBalance));
    expect(decimalFromExactPaise(decOpening)).toBe(SAMPLE_SUMMARY.decemberOpeningBalance);
    expect(decimalFromExactPaise(decOpening)).toBe("120700.00");

    const incomeRows = SAMPLE_TRANSACTIONS.filter((t) => t.direction === "INCOME");
    const expenseRows = SAMPLE_TRANSACTIONS.filter((t) => t.direction === "EXPENSE");

    const totalIncome = sumPaise(incomeRows.map((t) => t.amount));
    const totalExpense = sumPaise(expenseRows.map((t) => t.amount));
    const netCashFlow = totalIncome - totalExpense;

    expect(decimalFromExactPaise(totalIncome)).toBe("85000.00");
    expect(decimalFromExactPaise(totalExpense)).toBe("53800.00");
    expect(decimalFromExactPaise(netCashFlow)).toBe("31200.00");

    const closingFromAccounts = sumPaise(SAMPLE_ACCOUNTS.map((a) => a.currentTrackedBalance));
    expect(decimalFromExactPaise(closingFromAccounts)).toBe("151900.00");
    expect(decOpening + netCashFlow).toBe(closingFromAccounts);
  });

  it("reconciles every individual account balance including incoming and outgoing transfers", () => {
    for (const account of SAMPLE_ACCOUNTS) {
      const opening = exactPaiseFromDecimal(account.decemberOpeningBalance);
      const acctIncome = sumPaise(
        SAMPLE_TRANSACTIONS.filter(
          (t) => t.accountId === account.id && t.direction === "INCOME",
        ).map((t) => t.amount),
      );
      const acctExpense = sumPaise(
        SAMPLE_TRANSACTIONS.filter(
          (t) => t.accountId === account.id && t.direction === "EXPENSE",
        ).map((t) => t.amount),
      );
      const transfersIn = sumPaise(
        SAMPLE_TRANSFERS.filter((tr) => tr.destinationAccountId === account.id).map(
          (tr) => tr.amount,
        ),
      );
      const transfersOut = sumPaise(
        SAMPLE_TRANSFERS.filter((tr) => tr.sourceAccountId === account.id).map((tr) => tr.amount),
      );

      const derivedClosing = opening + acctIncome - acctExpense + transfersIn - transfersOut;
      expect(decimalFromExactPaise(derivedClosing)).toBe(account.currentTrackedBalance);
    }
  });

  it("splits December expenses into ₹39,300.00 budgeted and ₹14,500.00 unbudgeted rows", () => {
    const budgetedRows = SAMPLE_TRANSACTIONS.filter(
      (t) => t.direction === "EXPENSE" && t.isBudgetedCategory,
    );
    const unbudgetedRows = SAMPLE_TRANSACTIONS.filter(
      (t) => t.direction === "EXPENSE" && !t.isBudgetedCategory,
    );

    expect(decimalFromExactPaise(sumPaise(budgetedRows.map((t) => t.amount)))).toBe("39300.00");
    expect(decimalFromExactPaise(sumPaise(unbudgetedRows.map((t) => t.amount)))).toBe("14500.00");

    // Verify each budget card matches the sum of its individual transaction rows
    for (const budget of SAMPLE_BUDGETS) {
      const categoryRows = budgetedRows.filter((t) => t.category === budget.category);
      expect(decimalFromExactPaise(sumPaise(categoryRows.map((t) => t.amount)))).toBe(
        budget.spentAmount,
      );
    }

    for (const unbudgeted of SAMPLE_UNBUDGETED_CATEGORIES) {
      const categoryRows = unbudgetedRows.filter((t) => t.category === unbudgeted.category);
      expect(categoryRows).toHaveLength(unbudgeted.entries);
      expect(decimalFromExactPaise(sumPaise(categoryRows.map((t) => t.amount)))).toBe(
        unbudgeted.spentAmount,
      );
    }
  });

  it("reconciles ₹35,000.00 goal reservations and ₹1,16,900.00 unallocated tracked cash", () => {
    const reserved = sumPaise(SAMPLE_GOALS.map((g) => g.reservedAmount));
    const closing = exactPaiseFromDecimal(SAMPLE_SUMMARY.closingTrackedBalance);
    expect(decimalFromExactPaise(reserved)).toBe("35000.00");
    expect(decimalFromExactPaise(closing - reserved)).toBe("116900.00");
  });

  it("maintains coherent 6-month recorded history from 2026-07-01 anchors plus separate Jan 2027 projection", () => {
    const julyAnchor = sumPaise(SAMPLE_ACCOUNTS.map((a) => a.openingAmount));
    expect(decimalFromExactPaise(julyAnchor)).toBe("28500.00");

    let runningBalance = julyAnchor;
    for (const point of SAMPLE_CASH_FLOW_SERIES) {
      const inc = exactPaiseFromDecimal(point.income);
      const exp = exactPaiseFromDecimal(point.expense);
      const net = exactPaiseFromDecimal(point.netCashFlow);
      expect(inc - exp).toBe(net);
      runningBalance += net;
      expect(decimalFromExactPaise(runningBalance)).toBe(point.closingTrackedBalance);

      if (!point.isProjected) {
        for (const account of SAMPLE_ACCOUNTS) {
          expect(point.monthKey >= account.openingDate.slice(0, 7)).toBe(true);
        }
      }
    }

    const recordedMonths = SAMPLE_CASH_FLOW_SERIES.filter((p) => !p.isProjected);
    const projectedMonths = SAMPLE_CASH_FLOW_SERIES.filter((p) => p.isProjected);
    expect(recordedMonths).toHaveLength(6);
    expect(projectedMonths).toHaveLength(1);
    expect(recordedMonths[4]?.closingTrackedBalance).toBe("120700.00");
    expect(recordedMonths[5]?.closingTrackedBalance).toBe("151900.00");
  });

  it("models UPI strictly as a payment method and never as a financial account", () => {
    for (const account of SAMPLE_ACCOUNTS) {
      expect(account.name.toUpperCase()).not.toContain("UPI");
    }
    const upiTransactions = SAMPLE_TRANSACTIONS.filter((t) => t.paymentMethod === "UPI");
    expect(upiTransactions.length).toBeGreaterThan(0);
    for (const tx of upiTransactions) {
      expect(tx.accountId).toBe("acc-hdfc");
    }
  });
});
