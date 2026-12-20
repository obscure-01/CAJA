"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const emptySubscribe = () => () => {};

function useIsHydrated(): boolean {
  return React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const hydrated = useIsHydrated();

  const currentTheme = hydrated && resolvedTheme === "light" ? "light" : "dark";
  const nextTheme = currentTheme === "dark" ? "light" : "dark";

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() => setTheme(nextTheme)}
      aria-label={
        currentTheme === "dark"
          ? "Switch appearance to Warm Cream Paper light theme"
          : "Switch appearance to Dark Wood and Forest dark theme"
      }
      className={cn("min-h-11 gap-2 px-3", className)}
    >
      {currentTheme === "dark" ? (
        <>
          <Sun className="size-4 text-[var(--primary-text)]" aria-hidden="true" />
          <span className="hidden sm:inline">Paper light</span>
        </>
      ) : (
        <>
          <Moon className="size-4 text-[var(--primary-text)]" aria-hidden="true" />
          <span className="hidden sm:inline">Wood dark</span>
        </>
      )}
    </Button>
  );
}

export function ThemePreferenceSelector() {
  const { resolvedTheme, setTheme } = useTheme();
  const hydrated = useIsHydrated();

  const active = hydrated && resolvedTheme === "light" ? "light" : "dark";

  return (
    <div
      role="radiogroup"
      aria-label="Application appearance"
      className="grid gap-3 sm:grid-cols-2"
    >
      <button
        type="button"
        role="radio"
        aria-checked={active === "dark"}
        onClick={() => setTheme("dark")}
        className={cn(
          "flex min-h-24 flex-col justify-between rounded-lg border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]",
          active === "dark"
            ? "border-[var(--primary)] bg-[var(--muted)]"
            : "border-[var(--border-strong)] bg-[var(--card)] hover:bg-[var(--muted)]/70",
        )}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--foreground)]">
            <Moon className="size-4 text-[var(--primary-text)]" aria-hidden="true" />
            <span>Dark Wood &amp; Forest</span>
          </span>
          <span className="flex items-center gap-1" aria-hidden="true">
            <span className="size-3.5 rounded-full border border-[#8a6343] bg-[#0d0804]" />
            <span className="size-3.5 rounded-full border border-[#8a6343] bg-[#221208]" />
            <span className="size-3.5 rounded-full bg-[#d4860a]" />
          </span>
        </div>
        <p className="mt-2 text-xs text-[var(--muted-foreground)]">
          Default CAJA identity. Roasted-wood surfaces with warm cream type and amber resin accent.
        </p>
      </button>

      <button
        type="button"
        role="radio"
        aria-checked={active === "light"}
        onClick={() => setTheme("light")}
        className={cn(
          "flex min-h-24 flex-col justify-between rounded-lg border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]",
          active === "light"
            ? "border-[var(--primary)] bg-[var(--muted)]"
            : "border-[var(--border-strong)] bg-[var(--card)] hover:bg-[var(--muted)]/70",
        )}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--foreground)]">
            <Sun className="size-4 text-[var(--primary-text)]" aria-hidden="true" />
            <span>Warm Cream Paper</span>
          </span>
          <span className="flex items-center gap-1" aria-hidden="true">
            <span className="size-3.5 rounded-full border border-[#7d5d40] bg-[#faf6ec]" />
            <span className="size-3.5 rounded-full border border-[#7d5d40] bg-[#e8dec8]" />
            <span className="size-3.5 rounded-full bg-[#8f530e]" />
          </span>
        </div>
        <p className="mt-2 text-xs text-[var(--muted-foreground)]">
          Archival ledger paper surfaces with deep espresso ink and walnut borders for bright rooms.
        </p>
      </button>
    </div>
  );
}
