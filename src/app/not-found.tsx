import Link from "next/link";
import { CajaLogo } from "@/components/icons/caja-icons";
import { Button } from "@/components/ui/button";

export default function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-lg flex-col items-center justify-center px-6 py-16 text-center">
      <CajaLogo />
      <p className="mt-6 font-mono text-xs tracking-[0.14em] text-[var(--label-accent)] uppercase">
        404 · Page not found
      </p>
      <h1 className="mt-2 text-2xl font-semibold text-[var(--foreground)]">
        This ledger page does not exist
      </h1>
      <p className="mt-2 text-sm text-[var(--muted-foreground)]">
        Check the address or return to the sample overview dashboard.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Button asChild>
          <Link href="/dashboard">Open overview</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/">Return home</Link>
        </Button>
      </div>
    </main>
  );
}
