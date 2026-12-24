/**
 * Domain-aligned view types for CAJA's Stage 1 synthetic sample dataset.
 * Monetary amounts are stored strictly as canonical decimal strings ("151900.00")
 * to preserve exact INR precision and mirror Stage 2 API contracts.
 */

export type AccountType = "BANK" | "CASH" | "WALLET";

export type AccountStatus = "ACTIVE" | "ARCHIVED";

/**
 * Payment methods represent settlement channels, never separate pools of cash.
 * UPI draws directly from a BANK account and is never modeled as an Account.
 */
export type PaymentMethod = "UPI" | "DEBIT_CARD" | "CASH" | "BANK_TRANSFER" | "PREPAID_CARD";

export type EntryDirection = "INCOME" | "EXPENSE";

export type BudgetHealthStatus = "ON_TRACK" | "WARNING" | "EXCEEDED";

export type OccurrenceResolution = "PENDING" | "CONFIRMED" | "SKIPPED";

export type OccurrenceDueCode = "UPCOMING" | "DUE_TODAY" | "OVERDUE" | "CONFIRMED" | "SKIPPED";

export interface SampleAccount {
  id: string;
  name: string;
  institution: string;
  type: AccountType;
  status: AccountStatus;
  openingDate: string; // YYYY-MM-DD (Asia/Kolkata calendar date)
  openingAmount: string; // Opening balance on openingDate
  decemberOpeningBalance: string; // Derived balance entering 2026-12-01
  currentTrackedBalance: string; // Derived balance as of 2026-12-20
  supportedMethods: readonly PaymentMethod[];
  note: string;
}

export interface SampleTransaction {
  id: string;
  date: string; // YYYY-MM-DD
  title: string;
  category: string;
  isBudgetedCategory: boolean;
  direction: EntryDirection;
  amount: string; // Positive decimal string
  accountId: string;
  accountName: string;
  paymentMethod: PaymentMethod;
  note?: string;
  hasReceipt?: boolean;
}

export interface SampleTransfer {
  id: string;
  date: string;
  title: string;
  sourceAccountId: string;
  sourceAccountName: string;
  destinationAccountId: string;
  destinationAccountName: string;
  amount: string;
  paymentMethod: PaymentMethod;
  note: string;
}

export interface SampleBudget {
  id: string;
  category: string;
  periodLabel: string;
  limitAmount: string;
  spentAmount: string;
  remainingAmount: string; // Signed decimal string ("-1200.00" when exceeded)
  utilizationPercent: number;
}

export interface SampleMonthlyCashFlowPoint {
  monthKey: string; // YYYY-MM
  monthLabel: string;
  periodCoverageLabel: string;
  income: string;
  expense: string;
  netCashFlow: string;
  closingTrackedBalance: string;
  isProjected: boolean;
}

export interface SampleGoal {
  id: string;
  name: string;
  targetAmount: string;
  reservedAmount: string;
  remainingTargetAmount: string;
  targetDate: string;
  linkedAccountName: string;
  monthlyPaceAmount: string;
}

export interface SampleRecurringCommitment {
  id: string;
  title: string;
  category: string;
  direction: EntryDirection;
  amount: string;
  cadenceLabel: string;
  anchorDayNote: string;
  nextDueDate: string;
  accountName: string;
  paymentMethod: PaymentMethod;
  status: "ACTIVE" | "PAUSED";
  resolution?: OccurrenceResolution;
}
