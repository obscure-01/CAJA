export type RouteFidelityTier = "group-a-core" | "group-b-preview";

export type NavGroupId = "ledger" | "planning" | "system";

export type NavIconName =
  | "dashboard"
  | "accounts"
  | "transactions"
  | "budgets"
  | "recurring"
  | "goals"
  | "forecasting"
  | "simulator"
  | "insights"
  | "imports"
  | "reports"
  | "settings";

export interface AppNavItem {
  id: string;
  label: string;
  shortLabel: string;
  href: string;
  group: NavGroupId;
  icon: NavIconName;
  tier: RouteFidelityTier;
  description: string;
  previewBadge?: "Preview";
  mobilePrimary?: boolean;
}

export interface AppNavGroup {
  id: NavGroupId;
  label: string;
  items: readonly AppNavItem[];
}
