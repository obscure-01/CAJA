import {
  ArrowLeftRight,
  CalendarClock,
  FileSpreadsheet,
  FileText,
  Landmark,
  LayoutDashboard,
  PieChart,
  SlidersHorizontal,
  Sparkles,
  Target,
  TrendingUp,
  WalletCards,
} from "lucide-react";
import type { NavIconName } from "@/types/navigation";
import { cn } from "@/lib/utils";

export function NavIcon({ name, className }: { name: NavIconName; className?: string }) {
  const iconClass = cn("size-4 shrink-0", className);

  switch (name) {
    case "dashboard":
      return <LayoutDashboard className={iconClass} aria-hidden="true" />;
    case "accounts":
      return <Landmark className={iconClass} aria-hidden="true" />;
    case "transactions":
      return <ArrowLeftRight className={iconClass} aria-hidden="true" />;
    case "budgets":
      return <PieChart className={iconClass} aria-hidden="true" />;
    case "recurring":
      return <CalendarClock className={iconClass} aria-hidden="true" />;
    case "goals":
      return <Target className={iconClass} aria-hidden="true" />;
    case "forecasting":
      return <TrendingUp className={iconClass} aria-hidden="true" />;
    case "simulator":
      return <WalletCards className={iconClass} aria-hidden="true" />;
    case "insights":
      return <Sparkles className={iconClass} aria-hidden="true" />;
    case "imports":
      return <FileSpreadsheet className={iconClass} aria-hidden="true" />;
    case "reports":
      return <FileText className={iconClass} aria-hidden="true" />;
    case "settings":
      return <SlidersHorizontal className={iconClass} aria-hidden="true" />;
  }
}
