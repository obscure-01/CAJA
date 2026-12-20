"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, LogIn, Menu } from "lucide-react";
import { CajaLogo } from "@/components/icons/caja-icons";
import { NavIcon } from "@/components/layout/nav-icon";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { APP_NAV_GROUPS, APP_NAV_ITEMS } from "@/lib/constants/navigation";
import { cn } from "@/lib/utils";

function isRouteActive(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

function SidebarNavGroups({
  pathname,
  onNavigate,
  navLabel,
}: {
  pathname: string;
  onNavigate?: () => void;
  navLabel: string;
}) {
  return (
    <nav aria-label={navLabel} className="flex flex-1 flex-col gap-5 px-3 py-4">
      {APP_NAV_GROUPS.map((group) => (
        <div key={group.id} className="space-y-1">
          <p className="px-3 pb-1 text-xs font-medium text-[var(--label-accent)]">{group.label}</p>
          <ul className="space-y-0.5">
            {group.items.map((item) => {
              const active = isRouteActive(pathname, item.href);
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex min-h-11 items-center justify-between gap-2.5 rounded-md px-3 py-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]",
                      active
                        ? "rounded-l-none border-l-2 border-l-[var(--primary)] bg-[var(--muted)] font-medium text-[var(--foreground)]"
                        : "text-[var(--foreground-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--foreground)]",
                    )}
                  >
                    <span className="inline-flex min-w-0 items-center gap-2.5">
                      <NavIcon
                        name={item.icon}
                        className={
                          active ? "text-[var(--primary-text)]" : "text-[var(--label-accent)]"
                        }
                      />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {item.previewBadge ? (
                      <span className="rounded-sm border border-[var(--border-strong)] px-1.5 py-0.5 text-[11px] leading-none text-[var(--muted-foreground)]">
                        {item.previewBadge}
                      </span>
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}

      <div className="mt-auto space-y-1 border-t border-[var(--border)] pt-4">
        <Link
          href="/onboarding"
          onClick={onNavigate}
          aria-current={isRouteActive(pathname, "/onboarding") ? "page" : undefined}
          className="flex min-h-11 items-center gap-2.5 rounded-md px-3 py-2 text-xs font-medium text-[var(--foreground-secondary)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--foreground)]"
        >
          <Compass className="size-4 text-[var(--label-accent)]" aria-hidden="true" />
          <span>Account setup walkthrough</span>
        </Link>
        <Link
          href="/login"
          onClick={onNavigate}
          className="flex min-h-11 items-center gap-2.5 rounded-md px-3 py-2 text-xs font-medium text-[var(--foreground-secondary)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--foreground)]"
        >
          <LogIn className="size-4 text-[var(--label-accent)]" aria-hidden="true" />
          <span>Sign-in screen</span>
        </Link>
      </div>
    </nav>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? "/dashboard";
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const drawerTriggerRef = React.useRef<HTMLButtonElement | null>(null);

  const openDrawer = (trigger: HTMLButtonElement) => {
    drawerTriggerRef.current = trigger;
    setDrawerOpen(true);
  };

  const mobilePrimaryItems = React.useMemo(
    () => APP_NAV_ITEMS.filter((item) => item.mobilePrimary),
    [],
  );

  return (
    <div className="bg-background text-foreground flex min-h-screen w-full flex-col lg:flex-row">
      {/* Skip link for keyboard navigation */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-[var(--primary)] focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-[var(--primary-foreground)]"
      >
        Skip to main content
      </a>

      {/* Desktop persistent sidebar */}
      <aside
        aria-label="Desktop workspace sidebar"
        className="hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-64 lg:shrink-0 lg:flex-col lg:overflow-y-auto lg:border-r lg:border-[var(--border)] lg:bg-[var(--card)]"
      >
        <div className="flex h-16 shrink-0 items-center border-b border-[var(--border)] px-5">
          <Link href="/" className="rounded-sm">
            <CajaLogo subtitle="Personal Ledger" />
          </Link>
        </div>
        <SidebarNavGroups pathname={pathname} navLabel="Primary navigation" />
      </aside>

      {/* Mobile & tablet slide-over navigation drawer */}
      <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
        <SheetContent
          side="left"
          closeLabel="Close navigation menu"
          onCloseAutoFocus={(event) => {
            if (drawerTriggerRef.current) {
              event.preventDefault();
              drawerTriggerRef.current.focus();
            }
          }}
          className="overflow-y-auto p-0"
        >
          <SheetHeader>
            <SheetTitle>
              <CajaLogo subtitle="Personal Ledger" />
            </SheetTitle>
            <SheetDescription>Navigate ledger, planning, and preferences.</SheetDescription>
          </SheetHeader>
          <SidebarNavGroups
            pathname={pathname}
            navLabel="Mobile drawer navigation"
            onNavigate={() => setDrawerOpen(false)}
          />
        </SheetContent>
      </Sheet>

      {/* Content column */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex min-h-16 items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--background)]/95 px-4 py-2 backdrop-blur-xs sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-2.5">
            <Button
              variant="outline"
              size="icon"
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              onClick={(event) => openDrawer(event.currentTarget)}
              className="lg:hidden"
            >
              <Menu className="size-4" aria-hidden="true" />
            </Button>
            <Link href="/" className="rounded-sm lg:hidden">
              <CajaLogo />
            </Link>
            <DemoModeBanner compact className="hidden sm:inline-flex" />
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <span className="hidden rounded-md border border-[var(--border)] bg-[var(--card)] px-2.5 py-1.5 font-mono text-xs text-[var(--muted-foreground)] md:inline-block">
              {"INR (\u20B9) · Asia/Kolkata"}
            </span>
            <ThemeToggle />
          </div>
        </header>

        {/* Mobile demo disclosure banner */}
        <div className="border-b border-[var(--border)] bg-[var(--card)] px-4 py-2 sm:hidden">
          <DemoModeBanner compact className="w-full justify-center border-0 bg-transparent p-0" />
        </div>

        <main
          id="main-content"
          tabIndex={-1}
          className="mx-auto w-full max-w-7xl flex-1 px-4 pt-6 pb-28 outline-none sm:px-6 lg:px-8 lg:pb-12"
        >
          {children}
        </main>
      </div>

      {/* Mobile bottom quick navigation */}
      <nav
        aria-label="Quick mobile navigation"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--border-strong)] bg-[var(--card)] px-1 py-1 lg:hidden"
      >
        <ul className="grid grid-cols-[0.95fr_0.95fr_1.32fr_0.9fr_0.78fr] gap-0.5">
          {mobilePrimaryItems.map((item) => {
            const active = isRouteActive(pathname, item.href);
            return (
              <li key={item.id} className="min-w-0">
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-md px-0.5 py-1 text-[10.5px] font-medium transition-colors sm:text-[11px]",
                    active
                      ? "bg-[var(--muted)] text-[var(--primary-text)]"
                      : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]",
                  )}
                >
                  <NavIcon name={item.icon} className="size-4" />
                  <span className="max-w-full truncate">{item.shortLabel}</span>
                </Link>
              </li>
            );
          })}
          <li className="min-w-0">
            <button
              type="button"
              onClick={(event) => openDrawer(event.currentTarget)}
              aria-label="Open full navigation menu"
              className="flex min-h-12 w-full flex-col items-center justify-center gap-0.5 rounded-md px-0.5 py-1 text-[10.5px] font-medium text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)] sm:text-[11px]"
            >
              <Menu className="size-4" aria-hidden="true" />
              <span>More</span>
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
}
