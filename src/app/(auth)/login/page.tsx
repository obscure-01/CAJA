import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Lock } from "lucide-react";
import { DemoModeBanner } from "@/components/shared/demo-mode-banner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Sign In",
};

export default function LoginPage() {
  return (
    <div className="space-y-4">
      <DemoModeBanner compact className="w-full justify-center" />

      <Card className="border-[var(--border-strong)]">
        <CardHeader className="space-y-1.5">
          <p className="text-xs font-medium text-[var(--label-accent)]">Sign-in layout preview</p>
          <h1 className="text-xl leading-snug font-semibold text-[var(--foreground)]">
            Sign in to CAJA
          </h1>
          <CardDescription>
            This screen previews the sign-in layout. Live sign-in and private user accounts are not
            enabled in this demo.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-3">
          <div
            id="demo-auth-note"
            role="note"
            className="flex items-start gap-2.5 rounded-md border border-[var(--border-strong)] bg-[var(--muted)] p-3 text-xs text-[var(--foreground)]"
          >
            <Lock
              className="mt-0.5 size-4 shrink-0 text-[var(--primary-text)]"
              aria-hidden="true"
            />
            <div>
              <p className="font-medium">Sign-in unavailable in demo</p>
              <p className="mt-0.5 text-[var(--muted-foreground)]">
                OAuth buttons are disabled here. Use the button below to explore CAJA with sample
                INR records.
              </p>
            </div>
          </div>

          <Button
            variant="outline"
            disabled
            aria-describedby="demo-auth-note"
            className="w-full justify-center"
          >
            Continue with Google
          </Button>

          <Button
            variant="outline"
            disabled
            aria-describedby="demo-auth-note"
            className="w-full justify-center"
          >
            Continue with GitHub
          </Button>
        </CardContent>

        <CardFooter className="flex flex-col items-stretch gap-2.5">
          <Button asChild className="w-full">
            <Link href="/dashboard">
              <span>Explore demo</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
          <Button variant="ghost" size="sm" asChild className="min-h-11 w-full">
            <Link href="/onboarding">Preview account setup</Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
