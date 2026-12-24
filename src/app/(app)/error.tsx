"use client";

import { ErrorState } from "@/components/shared/feedback-states";
import { Button } from "@/components/ui/button";

export default function WorkspaceError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="py-8">
      <ErrorState
        title="Unable to render this view"
        description="An unexpected interface error occurred while loading your ledger workspace. Your data was not modified."
        action={
          <Button variant="outline" onClick={() => reset()}>
            Try again
          </Button>
        }
      />
    </div>
  );
}
