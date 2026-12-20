import { decimalFromExactPaise, exactPaiseFromDecimal } from "@/lib/formatting/currency";
import type {
  OccurrenceDueCode,
  OccurrenceResolution,
  PaymentMethod,
  SampleAccount,
  SampleBudget,
  SampleGoal,
  SampleMonthlyCashFlowPoint,
  SampleRecurringCommitment,
  SampleTransaction,
  SampleTransfer,
} from "@/types/demo";

/**
 * Single deterministic sample date for CAJA's Stage 1 demo and demo tests (Asia/Kolkata).
 */
export const SAMPLE_AS_OF_DATE = "2026-12-20";

export const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = Object.freeze({
  UPI: "UPI",
  DEBIT_CARD: "Debit card",
  CASH: "Cash",
  BANK_TRANSFER: "Bank transfer",
  PREPAID_CARD: "Transit card",
});

export const SAMPLE_ACCOUNTS: readonly SampleAccount[] = Object.freeze([
  {
    id: "acc-hdfc",
    name: "HDFC Savings Account",
    institution: "HDFC Bank · Primary salary & bills",
    type: "BANK",
    status: "ACTIVE",
    openingDate: "2026-07-01",
    openingAmount: "25000.00",
    decemberOpeningBalance: "115000.00",
    currentTrackedBalance: "146700.00",
    supportedMethods: ["UPI", "DEBIT_CARD", "BANK_TRANSFER"],
    note: "UPI payments debit this bank balance directly and are never counted as a separate account.",
  },
  {
    id: "acc-cash",
    name: "Physical Cash",
    institution: "Cash on hand",
    type: "CASH",
    status: "ACTIVE",
    openingDate: "2026-07-01",
    openingAmount: "2500.00",
    decemberOpeningBalance: "4500.00",
    currentTrackedBalance: "3850.00",
    supportedMethods: ["CASH"],
    note: "Topped up through recorded ATM withdrawals from HDFC Savings.",
  },
  {
    id: "acc-metro",
    name: "Metro & Transit Card",
    institution: "Namma Metro prepaid card",
    type: "WALLET",
    status: "ACTIVE",
    openingDate: "2026-07-01",
    openingAmount: "1000.00",
    decemberOpeningBalance: "1200.00",
    currentTrackedBalance: "1350.00",
    supportedMethods: ["PREPAID_CARD"],
    note: "Separate prepaid balance funded by internal top-up transfers.",
  },
  {
    id: "acc-campus-archived",
    name: "Old Campus Savings",
    institution: "SBI Campus Branch · Reconciled & archived",
    type: "BANK",
    status: "ARCHIVED",
    openingDate: "2026-07-01",
    openingAmount: "0.00",
    decemberOpeningBalance: "0.00",
    currentTrackedBalance: "0.00",
    supportedMethods: ["BANK_TRANSFER"],
    note: "Brought to ₹0.00 before archiving. Kept for historical records and closed to new entries.",
  },
]);

export const SAMPLE_TRANSACTIONS: readonly SampleTransaction[] = Object.freeze([
  {
    id: "tx-16",
    date: "2026-12-19",
    title: "Supermarket Monthly Provisions",
    category: "Food & Groceries",
    isBudgetedCategory: true,
    direction: "EXPENSE",
    amount: "2200.00",
    accountId: "acc-hdfc",
    accountName: "HDFC Savings Account",
    paymentMethod: "DEBIT_CARD",
    note: "Staples, cooking oil, and household grains.",
    hasReceipt: true,
  },
  {
    id: "tx-11",
    date: "2026-12-18",
    title: "Neighborhood Rickshaw & Bus Fares",
    category: "Transport & Commute",
    isBudgetedCategory: true,
    direction: "EXPENSE",
    amount: "1050.00",
    accountId: "acc-cash",
    accountName: "Physical Cash",
    paymentMethod: "CASH",
    note: "Local transit trips across two weeks.",
  },
  {
    id: "tx-17",
    date: "2026-12-17",
    title: "Campus Pharmacy & First-Aid Supplies",
    category: "Health & Medical",
    isBudgetedCategory: false,
    direction: "EXPENSE",
    amount: "1000.00",
    accountId: "acc-cash",
    accountName: "Physical Cash",
    paymentMethod: "CASH",
    note: "Medical essentials outside monthly category budgets.",
  },
  {
    id: "tx-07",
    date: "2026-12-16",
    title: "Darshini Tiffin & Team Lunch",
    category: "Food & Groceries",
    isBudgetedCategory: true,
    direction: "EXPENSE",
    amount: "1450.00",
    accountId: "acc-cash",
    accountName: "Physical Cash",
    paymentMethod: "CASH",
  },
  {
    id: "tx-14",
    date: "2026-12-15",
    title: "Mobile Postpaid & Cloud Backup",
    category: "Utilities & Bills",
    isBudgetedCategory: true,
    direction: "EXPENSE",
    amount: "3000.00",
    accountId: "acc-hdfc",
    accountName: "HDFC Savings Account",
    paymentMethod: "UPI",
    note: "Paid by UPI from HDFC Savings.",
  },
  {
    id: "tx-02",
    date: "2026-12-14",
    title: "Backend Architecture Workshop Honorarium",
    category: "Freelance & Consulting",
    isBudgetedCategory: false,
    direction: "INCOME",
    amount: "7000.00",
    accountId: "acc-hdfc",
    accountName: "HDFC Savings Account",
    paymentMethod: "UPI",
    note: "One-off weekend workshop stipend received by UPI.",
  },
  {
    id: "tx-10",
    date: "2026-12-13",
    title: "Cab Transfer — Kempegowda Airport",
    category: "Transport & Commute",
    isBudgetedCategory: true,
    direction: "EXPENSE",
    amount: "1900.00",
    accountId: "acc-hdfc",
    accountName: "HDFC Savings Account",
    paymentMethod: "UPI",
  },
  {
    id: "tx-15",
    date: "2026-12-12",
    title: "Systems Engineering Textbooks & Exam Fee",
    category: "Education & Books",
    isBudgetedCategory: false,
    direction: "EXPENSE",
    amount: "9000.00",
    accountId: "acc-hdfc",
    accountName: "HDFC Savings Account",
    paymentMethod: "UPI",
    note: "Semester textbooks and exam registration (outside monthly budgets).",
    hasReceipt: true,
  },
  {
    id: "tx-06",
    date: "2026-12-11",
    title: "Fresh Produce & Dairy Market",
    category: "Food & Groceries",
    isBudgetedCategory: true,
    direction: "EXPENSE",
    amount: "2150.00",
    accountId: "acc-cash",
    accountName: "Physical Cash",
    paymentMethod: "CASH",
  },
  {
    id: "tx-13",
    date: "2026-12-10",
    title: "Annual Dental Checkup & Diagnostics",
    category: "Health & Medical",
    isBudgetedCategory: false,
    direction: "EXPENSE",
    amount: "4500.00",
    accountId: "acc-hdfc",
    accountName: "HDFC Savings Account",
    paymentMethod: "DEBIT_CARD",
    note: "Preventive checkup outside monthly recurring budgets.",
    hasReceipt: true,
  },
  {
    id: "tx-09",
    date: "2026-12-08",
    title: "Namma Metro Commute Fares",
    category: "Transport & Commute",
    isBudgetedCategory: true,
    direction: "EXPENSE",
    amount: "1850.00",
    accountId: "acc-metro",
    accountName: "Metro & Transit Card",
    paymentMethod: "PREPAID_CARD",
    note: "Turnstile fares deducted from prepaid transit card.",
  },
  {
    id: "tx-12",
    date: "2026-12-07",
    title: "ACT Fibernet Broadband",
    category: "Utilities & Bills",
    isBudgetedCategory: true,
    direction: "EXPENSE",
    amount: "1350.00",
    accountId: "acc-hdfc",
    accountName: "HDFC Savings Account",
    paymentMethod: "DEBIT_CARD",
    hasReceipt: true,
  },
  {
    id: "tx-05",
    date: "2026-12-06",
    title: "Nature's Basket Weekly Groceries",
    category: "Food & Groceries",
    isBudgetedCategory: true,
    direction: "EXPENSE",
    amount: "3400.00",
    accountId: "acc-hdfc",
    accountName: "HDFC Savings Account",
    paymentMethod: "UPI",
    hasReceipt: true,
  },
  {
    id: "tx-04",
    date: "2026-12-05",
    title: "Resident Welfare Maintenance",
    category: "Housing & Rent",
    isBudgetedCategory: true,
    direction: "EXPENSE",
    amount: "1500.00",
    accountId: "acc-hdfc",
    accountName: "HDFC Savings Account",
    paymentMethod: "UPI",
  },
  {
    id: "tx-08",
    date: "2026-12-04",
    title: "BESCOM Electricity Bill",
    category: "Utilities & Bills",
    isBudgetedCategory: true,
    direction: "EXPENSE",
    amount: "2450.00",
    accountId: "acc-hdfc",
    accountName: "HDFC Savings Account",
    paymentMethod: "UPI",
    hasReceipt: true,
  },
  {
    id: "tx-03",
    date: "2026-12-03",
    title: "Apartment Rent — Indiranagar",
    category: "Housing & Rent",
    isBudgetedCategory: true,
    direction: "EXPENSE",
    amount: "17000.00",
    accountId: "acc-hdfc",
    accountName: "HDFC Savings Account",
    paymentMethod: "BANK_TRANSFER",
    note: "Monthly apartment rent transfer.",
    hasReceipt: true,
  },
  {
    id: "tx-01",
    date: "2026-12-01",
    title: "Monthly Salary — Tech Systems Pvt Ltd",
    category: "Salary",
    isBudgetedCategory: false,
    direction: "INCOME",
    amount: "78000.00",
    accountId: "acc-hdfc",
    accountName: "HDFC Savings Account",
    paymentMethod: "BANK_TRANSFER",
    note: "Net December salary credit.",
  },
]);

export const SAMPLE_TRANSFERS: readonly SampleTransfer[] = Object.freeze([
  {
    id: "tr-02",
    date: "2026-12-08",
    title: "Metro Card Top-Up",
    sourceAccountId: "acc-hdfc",
    sourceAccountName: "HDFC Savings Account",
    destinationAccountId: "acc-metro",
    destinationAccountName: "Metro & Transit Card",
    amount: "2000.00",
    paymentMethod: "UPI",
    note: "Moves money from bank to transit card; excluded from income and expenses.",
  },
  {
    id: "tr-01",
    date: "2026-12-02",
    title: "ATM Cash Withdrawal",
    sourceAccountId: "acc-hdfc",
    sourceAccountName: "HDFC Savings Account",
    destinationAccountId: "acc-cash",
    destinationAccountName: "Physical Cash",
    amount: "5000.00",
    paymentMethod: "DEBIT_CARD",
    note: "Moves money from bank to cash on hand; combined balance stays unchanged.",
  },
]);

export const SAMPLE_BUDGETS: readonly SampleBudget[] = Object.freeze([
  {
    id: "bgt-food",
    category: "Food & Groceries",
    periodLabel: "1–20 Dec 2026",
    limitAmount: "8000.00",
    spentAmount: "9200.00",
    remainingAmount: "-1200.00",
    utilizationPercent: 115,
  },
  {
    id: "bgt-housing",
    category: "Housing & Rent",
    periodLabel: "1–20 Dec 2026",
    limitAmount: "20000.00",
    spentAmount: "18500.00",
    remainingAmount: "1500.00",
    utilizationPercent: 92.5,
  },
  {
    id: "bgt-transport",
    category: "Transport & Commute",
    periodLabel: "1–20 Dec 2026",
    limitAmount: "6000.00",
    spentAmount: "4800.00",
    remainingAmount: "1200.00",
    utilizationPercent: 80,
  },
  {
    id: "bgt-utilities",
    category: "Utilities & Bills",
    periodLabel: "1–20 Dec 2026",
    limitAmount: "10000.00",
    spentAmount: "6800.00",
    remainingAmount: "3200.00",
    utilizationPercent: 68,
  },
]);

export const SAMPLE_UNBUDGETED_CATEGORIES = Object.freeze([
  { category: "Education & Books", spentAmount: "9000.00", entries: 1 },
  { category: "Health & Medical", spentAmount: "5500.00", entries: 2 },
]);

export const SAMPLE_GOALS: readonly SampleGoal[] = Object.freeze([
  {
    id: "goal-emergency",
    name: "Emergency Medical & Rent Reserve",
    targetAmount: "60000.00",
    reservedAmount: "25000.00",
    remainingTargetAmount: "35000.00",
    targetDate: "2027-06-30",
    linkedAccountName: "HDFC Savings Account",
    monthlyPaceAmount: "5833.34",
  },
  {
    id: "goal-workstation",
    name: "Workstation Upgrade Fund",
    targetAmount: "40000.00",
    reservedAmount: "10000.00",
    remainingTargetAmount: "30000.00",
    targetDate: "2027-05-31",
    linkedAccountName: "HDFC Savings Account",
    monthlyPaceAmount: "6000.00",
  },
]);

/**
 * Intentionally stored in rule-definition order; callers MUST use getSortedUpcomingCommitments()
 * so upcoming lists are sorted deterministically by full local due date without mutating this array.
 */
export const SAMPLE_RECURRING: readonly SampleRecurringCommitment[] = Object.freeze([
  {
    id: "rec-salary",
    title: "Monthly Salary — Tech Systems Pvt Ltd",
    category: "Salary",
    direction: "INCOME",
    amount: "78000.00",
    cadenceLabel: "Monthly · Day 1",
    anchorDayNote: "Recorded after salary credit is confirmed on the 1st.",
    nextDueDate: "2027-01-01",
    accountName: "HDFC Savings Account",
    paymentMethod: "BANK_TRANSFER",
    status: "ACTIVE",
  },
  {
    id: "rec-rent",
    title: "Apartment Rent — Indiranagar",
    category: "Housing & Rent",
    direction: "EXPENSE",
    amount: "17000.00",
    cadenceLabel: "Monthly · Day 3",
    anchorDayNote: "Fixed lease schedule; confirmed manually when paid.",
    nextDueDate: "2027-01-03",
    accountName: "HDFC Savings Account",
    paymentMethod: "BANK_TRANSFER",
    status: "ACTIVE",
  },
  {
    id: "rec-broadband",
    title: "ACT Fibernet Broadband",
    category: "Utilities & Bills",
    direction: "EXPENSE",
    amount: "1350.00",
    cadenceLabel: "Monthly · Day 7",
    anchorDayNote: "Fixed monthly broadband plan.",
    nextDueDate: "2027-01-07",
    accountName: "HDFC Savings Account",
    paymentMethod: "DEBIT_CARD",
    status: "ACTIVE",
  },
  {
    id: "rec-sip-saving",
    title: "Month-End Utility & Cloud Settlement",
    category: "Utilities & Bills",
    direction: "EXPENSE",
    amount: "3000.00",
    cadenceLabel: "Monthly · Day 31 (month-end clamp)",
    anchorDayNote: "Uses the last day of shorter months (such as 28 Feb), then returns to Day 31.",
    nextDueDate: "2026-12-31",
    accountName: "HDFC Savings Account",
    paymentMethod: "UPI",
    status: "ACTIVE",
  },
]);

/**
 * Six recorded periods (Jul–Nov full months + 1–20 Dec 2026 so far) plus illustrative 1–31 Jan 2027 projection.
 */
export const SAMPLE_CASH_FLOW_SERIES: readonly SampleMonthlyCashFlowPoint[] = Object.freeze([
  {
    monthKey: "2026-07",
    monthLabel: "Jul 26",
    periodCoverageLabel: "Full month",
    income: "78000.00",
    expense: "59500.00",
    netCashFlow: "18500.00",
    closingTrackedBalance: "47000.00",
    isProjected: false,
  },
  {
    monthKey: "2026-08",
    monthLabel: "Aug 26",
    periodCoverageLabel: "Full month",
    income: "78000.00",
    expense: "61200.00",
    netCashFlow: "16800.00",
    closingTrackedBalance: "63800.00",
    isProjected: false,
  },
  {
    monthKey: "2026-09",
    monthLabel: "Sep 26",
    periodCoverageLabel: "Full month",
    income: "82000.00",
    expense: "62400.00",
    netCashFlow: "19600.00",
    closingTrackedBalance: "83400.00",
    isProjected: false,
  },
  {
    monthKey: "2026-10",
    monthLabel: "Oct 26",
    periodCoverageLabel: "Full month",
    income: "80000.00",
    expense: "64100.00",
    netCashFlow: "15900.00",
    closingTrackedBalance: "99300.00",
    isProjected: false,
  },
  {
    monthKey: "2026-11",
    monthLabel: "Nov 26",
    periodCoverageLabel: "Full month",
    income: "85000.00",
    expense: "63600.00",
    netCashFlow: "21400.00",
    closingTrackedBalance: "120700.00",
    isProjected: false,
  },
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
]);

function sumDecimalPaise(values: readonly string[]): bigint {
  return values.reduce((acc, v) => acc + exactPaiseFromDecimal(v), 0n);
}

// Derive summary figures once from shared row fixtures
const derivedJulyOpeningPaise = sumDecimalPaise(SAMPLE_ACCOUNTS.map((a) => a.openingAmount));
const derivedDecOpeningPaise = sumDecimalPaise(
  SAMPLE_ACCOUNTS.map((a) => a.decemberOpeningBalance),
);
const derivedIncomeRows = SAMPLE_TRANSACTIONS.filter((t) => t.direction === "INCOME");
const derivedExpenseRows = SAMPLE_TRANSACTIONS.filter((t) => t.direction === "EXPENSE");
const derivedDecIncomePaise = sumDecimalPaise(derivedIncomeRows.map((t) => t.amount));
const derivedDecExpensePaise = sumDecimalPaise(derivedExpenseRows.map((t) => t.amount));
const derivedDecBudgetedExpensePaise = sumDecimalPaise(
  SAMPLE_TRANSACTIONS.filter((t) => t.direction === "EXPENSE" && t.isBudgetedCategory).map(
    (t) => t.amount,
  ),
);
const derivedDecUnbudgetedExpensePaise = sumDecimalPaise(
  SAMPLE_TRANSACTIONS.filter((t) => t.direction === "EXPENSE" && !t.isBudgetedCategory).map(
    (t) => t.amount,
  ),
);
const derivedDecNetFlowPaise = derivedDecIncomePaise - derivedDecExpensePaise;
const derivedClosingPaise = derivedDecOpeningPaise + derivedDecNetFlowPaise;
const derivedGoalReservedPaise = sumDecimalPaise(SAMPLE_GOALS.map((g) => g.reservedAmount));
const derivedUnallocatedPaise = derivedClosingPaise - derivedGoalReservedPaise;
const derivedBudgetLimitPaise = sumDecimalPaise(SAMPLE_BUDGETS.map((b) => b.limitAmount));
const derivedTransfersVolumePaise = sumDecimalPaise(SAMPLE_TRANSFERS.map((tr) => tr.amount));
const derivedSavingsRateTenths = Number(
  (derivedDecNetFlowPaise * 1000n + derivedDecIncomePaise / 2n) / derivedDecIncomePaise,
);

export const SAMPLE_SUMMARY = Object.freeze({
  periodLabel: "1–20 Dec 2026",
  periodShortLabel: "December so far",
  asOfDate: SAMPLE_AS_OF_DATE,
  asOfLabel: "20 Dec 2026",
  timezone: "Asia/Kolkata",
  currency: "INR",
  julyOpeningAnchorTotal: decimalFromExactPaise(derivedJulyOpeningPaise),
  decemberOpeningBalance: decimalFromExactPaise(derivedDecOpeningPaise),
  incomeEntryCount: derivedIncomeRows.length,
  expenseEntryCount: derivedExpenseRows.length,
  decemberIncome: decimalFromExactPaise(derivedDecIncomePaise),
  decemberExpense: decimalFromExactPaise(derivedDecExpensePaise),
  decemberNetCashFlow: decimalFromExactPaise(derivedDecNetFlowPaise),
  decemberBudgetedExpense: decimalFromExactPaise(derivedDecBudgetedExpensePaise),
  decemberUnbudgetedExpense: decimalFromExactPaise(derivedDecUnbudgetedExpensePaise),
  decemberTotalBudgetLimit: decimalFromExactPaise(derivedBudgetLimitPaise),
  decemberInternalTransfersVolume: decimalFromExactPaise(derivedTransfersVolumePaise),
  closingTrackedBalance: decimalFromExactPaise(derivedClosingPaise),
  reservedForGoals: decimalFromExactPaise(derivedGoalReservedPaise),
  unallocatedTrackedCash: decimalFromExactPaise(derivedUnallocatedPaise),
  decemberSavingsRateSoFarLabel: `${(derivedSavingsRateTenths / 10).toFixed(1)}%`,
  novemberFullMonthExpenseReference:
    SAMPLE_CASH_FLOW_SERIES.find((m) => m.monthKey === "2026-11")?.expense ?? "63600.00",
});

/**
 * Shared active vs archived account selectors (F06).
 */
export function getActiveSampleAccounts(
  accounts: readonly SampleAccount[] = SAMPLE_ACCOUNTS,
): SampleAccount[] {
  return accounts.filter((account) => account.status === "ACTIVE");
}

export function getArchivedSampleAccounts(
  accounts: readonly SampleAccount[] = SAMPLE_ACCOUNTS,
): SampleAccount[] {
  return accounts.filter((account) => account.status === "ARCHIVED");
}

/**
 * Non-mutating due-date sort and local calendar due-state helper (F02).
 */
export function getSortedUpcomingCommitments(
  items: readonly SampleRecurringCommitment[] = SAMPLE_RECURRING,
): SampleRecurringCommitment[] {
  return [...items].sort(
    (a, b) => a.nextDueDate.localeCompare(b.nextDueDate) || a.id.localeCompare(b.id),
  );
}

export function getOccurrenceDueStatus(
  dueDate: string,
  asOfDate: string = SAMPLE_AS_OF_DATE,
  resolution: OccurrenceResolution = "PENDING",
): {
  code: OccurrenceDueCode;
  label: "Upcoming" | "Due today" | "Overdue" | "Confirmed" | "Skipped";
  awaitingConfirmation: boolean;
} {
  if (resolution === "CONFIRMED") {
    return { code: "CONFIRMED", label: "Confirmed", awaitingConfirmation: false };
  }
  if (resolution === "SKIPPED") {
    return { code: "SKIPPED", label: "Skipped", awaitingConfirmation: false };
  }
  if (dueDate > asOfDate) {
    return { code: "UPCOMING", label: "Upcoming", awaitingConfirmation: false };
  }
  if (dueDate === asOfDate) {
    return { code: "DUE_TODAY", label: "Due today", awaitingConfirmation: true };
  }
  return { code: "OVERDUE", label: "Overdue", awaitingConfirmation: true };
}

/**
 * Shared illustrative 1–31 Jan 2027 calendar-month forecast & what-if purchase derivation (F04).
 */
const scheduledJanSalaryPaise = sumDecimalPaise(
  SAMPLE_RECURRING.filter((r) => r.status === "ACTIVE" && r.direction === "INCOME").map(
    (r) => r.amount,
  ),
);
const scheduledMonthlyBillsPaise = sumDecimalPaise(
  SAMPLE_RECURRING.filter((r) => r.status === "ACTIVE" && r.direction === "EXPENSE").map(
    (r) => r.amount,
  ),
);
const janSeriesPoint = SAMPLE_CASH_FLOW_SERIES.find((m) => m.monthKey === "2027-01")!;
const totalJanProjectedInflowPaise = exactPaiseFromDecimal(janSeriesPoint.income);
const totalJanProjectedOutflowPaise = exactPaiseFromDecimal(janSeriesPoint.expense);
const estimatedJanSideIncomePaise = totalJanProjectedInflowPaise - scheduledJanSalaryPaise;
const estimatedJanVariableLivingPaise = totalJanProjectedOutflowPaise - scheduledMonthlyBillsPaise;
const janProjectedNetFlowPaise = totalJanProjectedInflowPaise - totalJanProjectedOutflowPaise;
const janAssumedOpeningPaise = exactPaiseFromDecimal(SAMPLE_SUMMARY.closingTrackedBalance);
const janProjectedClosingPaise = janAssumedOpeningPaise + janProjectedNetFlowPaise;
const pendingDec31UtilityBill =
  SAMPLE_RECURRING.find((r) => r.nextDueDate === "2026-12-31")?.amount ?? "3000.00";

export const SAMPLE_JANUARY_PROJECTION = Object.freeze({
  windowLabel: "1–31 Jan 2027",
  assumedOpeningBalance: decimalFromExactPaise(janAssumedOpeningPaise),
  excludedPendingDec31BillAmount: pendingDec31UtilityBill,
  scheduledSalaryInflow: decimalFromExactPaise(scheduledJanSalaryPaise), // "78000.00"
  estimatedSideInflow: decimalFromExactPaise(estimatedJanSideIncomePaise), // "7000.00"
  totalProjectedInflow: decimalFromExactPaise(totalJanProjectedInflowPaise), // "85000.00"
  scheduledBillsOutflow: decimalFromExactPaise(scheduledMonthlyBillsPaise), // "21350.00"
  estimatedVariableOutflow: decimalFromExactPaise(estimatedJanVariableLivingPaise), // "33150.00"
  totalProjectedOutflow: decimalFromExactPaise(totalJanProjectedOutflowPaise), // "54500.00"
  projectedNetCashFlow: decimalFromExactPaise(janProjectedNetFlowPaise), // "30500.00"
  projectedClosingBalance: decimalFromExactPaise(janProjectedClosingPaise), // "182400.00"
});

export function computeIllustrativePurchaseScenario(purchaseAmount: string = "18000.00") {
  const purchasePaise = exactPaiseFromDecimal(purchaseAmount);
  if (purchasePaise <= 0n) {
    throw new Error("Hypothetical purchase amount must be positive.");
  }

  const baselineBalancePaise = exactPaiseFromDecimal(SAMPLE_SUMMARY.closingTrackedBalance);
  const reservedGoalsPaise = exactPaiseFromDecimal(SAMPLE_SUMMARY.reservedForGoals);
  const baselineAfterGoalsPaise = baselineBalancePaise - reservedGoalsPaise;
  const baselineJanClosePaise = exactPaiseFromDecimal(
    SAMPLE_JANUARY_PROJECTION.projectedClosingBalance,
  );

  // Subtract the hypothetical purchase once; keep goal reservations subtracted once (never double-counted)
  const afterPurchaseBalancePaise = baselineBalancePaise - purchasePaise;
  const afterPurchaseAfterGoalsPaise = afterPurchaseBalancePaise - reservedGoalsPaise;
  const afterPurchaseJanClosePaise = baselineJanClosePaise - purchasePaise;

  return {
    purchaseAmount: decimalFromExactPaise(purchasePaise),
    baselineTrackedBalance: decimalFromExactPaise(baselineBalancePaise),
    afterPurchaseTrackedBalance: decimalFromExactPaise(afterPurchaseBalancePaise),
    goalReservations: decimalFromExactPaise(reservedGoalsPaise),
    baselineAfterGoals: decimalFromExactPaise(baselineAfterGoalsPaise),
    afterPurchaseAfterGoals: decimalFromExactPaise(afterPurchaseAfterGoalsPaise),
    baselineJanuaryClosing: decimalFromExactPaise(baselineJanClosePaise),
    afterPurchaseJanuaryClosing: decimalFromExactPaise(afterPurchaseJanClosePaise),
  };
}

export const SAMPLE_CATEGORY_SHARES = Object.freeze(
  [
    "Housing & Rent",
    "Food & Groceries",
    "Education & Books",
    "Utilities & Bills",
    "Health & Medical",
    "Transport & Commute",
  ].map((category) => {
    const rows = SAMPLE_TRANSACTIONS.filter(
      (t) => t.direction === "EXPENSE" && t.category === category,
    );
    const catPaise = sumDecimalPaise(rows.map((r) => r.amount));
    const isBudgeted = rows[0]?.isBudgetedCategory ?? false;
    const budget = SAMPLE_BUDGETS.find((b) => b.category === category);
    const isExceeded = budget !== undefined && catPaise > exactPaiseFromDecimal(budget.limitAmount);
    const shareTenths = Number(
      (catPaise * 1000n + derivedDecExpensePaise / 2n) / derivedDecExpensePaise,
    );

    return {
      category,
      amount: decimalFromExactPaise(catPaise),
      shareLabel: `${(shareTenths / 10).toFixed(1)}%`,
      scopeLabel: !isBudgeted
        ? "Outside monthly budget"
        : isExceeded
          ? "Monthly budget (exceeded)"
          : "Monthly budget",
    };
  }),
);
