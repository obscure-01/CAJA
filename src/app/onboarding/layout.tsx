import Link from "next/link";
import { CajaLogo } from "@/components/icons/caja-icons";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";

export default function OnboardingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="bg-background text-foreground flex min-h-screen flex-col">
      <a
        href="#onboarding-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-[var(--primary)] focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-[var(--primary-foreground)]"
      >
        Skip to setup steps
      </a>

      <header className="border-b border-[var(--border)] bg-[var(--card)]">
        <div className="mx-auto flex min-h-16 max-w-4xl flex-wrap items-center justify-between gap-3 px-4 py-2 sm:px-6">
          <Link href="/">
            <CajaLogo subtitle="Workspace Setup" />
          </Link>
          <div className="flex items-center gap-2">
            <DemoModeBanner compact className="hidden sm:inline-flex" />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main
        id="onboarding-main"
        tabIndex={-1}
        className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 outline-none sm:px-6"
      >
        {children}
      </main>
    </div>
  );
}
