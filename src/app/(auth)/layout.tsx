import Link from "next/link";
import { CajaLogo } from "@/components/icons/caja-icons";
import { ThemeToggle } from "@/components/layout/theme-toggle";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="bg-background text-foreground flex min-h-screen flex-col">
      <a
        href="#auth-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-[var(--primary)] focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-[var(--primary-foreground)]"
      >
        Skip to sign-in content
      </a>

      <header className="flex min-h-16 items-center justify-between border-b border-[var(--border)] bg-[var(--card)] px-4 sm:px-6">
        <Link href="/">
          <CajaLogo subtitle="Personal Ledger" />
        </Link>
        <ThemeToggle />
      </header>

      <main
        id="auth-main"
        tabIndex={-1}
        className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-12 outline-none"
      >
        {children}
      </main>
    </div>
  );
}
