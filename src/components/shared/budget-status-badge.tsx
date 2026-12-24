import { AlertOctagon, AlertTriangle, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { BudgetHealthStatus } from "@/types/demo";

export function BudgetStatusBadge({
  status,
  isAtExactLimit = false,
}: {
  status: BudgetHealthStatus;
  isAtExactLimit?: boolean;
}) {
  if (status === "ON_TRACK") {
    return (
      <Badge variant="positive" aria-label="Budget status: On track">
        <CheckCircle2 className="size-3.5" aria-hidden="true" />
        <span>On track</span>
      </Badge>
    );
  }

  if (status === "WARNING") {
    const label = isAtExactLimit ? "At limit" : "Near limit";
    return (
      <Badge variant="warning" aria-label={`Budget status: ${label}`}>
        <AlertTriangle className="size-3.5" aria-hidden="true" />
        <span>{label}</span>
      </Badge>
    );
  }

  return (
    <Badge variant="negative" aria-label="Budget status: Exceeded">
      <AlertOctagon className="size-3.5" aria-hidden="true" />
      <span>Exceeded</span>
    </Badge>
  );
}
