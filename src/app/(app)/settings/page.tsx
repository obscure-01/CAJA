import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { ThemePreferenceSelector } from "@/components/layout/theme-toggle";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input, Label } from "@/components/ui/input";

export const metadata: Metadata = {
  title: "Settings",
};

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Preferences"
        title="Settings"
        description="Choose your theme appearance and review the INR number format and local timezone used across this sample workspace."
      />

      <Card className="border-[var(--border-strong)]">
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle>Appearance</CardTitle>
            <Badge variant="positive">Saved in this browser</Badge>
          </div>
          <CardDescription>
            Dark Wood &amp; Forest is CAJA&apos;s default theme. Switch to Warm Cream Paper at any
            time; your choice persists across page reloads.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ThemePreferenceSelector />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle>Currency &amp; Calendar Defaults</CardTitle>
            <Badge variant="secondary">Sample defaults</Badge>
          </div>
          <CardDescription>
            Used for Indian lakh and crore grouping, monthly budget periods, and scheduled due
            dates.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-1.5">
            <Label htmlFor="set-currency">Currency</Label>
            <Input id="set-currency" value="INR (₹)" readOnly />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="set-grouping">Number format</Label>
            <Input id="set-grouping" value="en-IN (₹1,51,900.00)" readOnly className="font-mono" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="set-timezone">Calendar timezone</Label>
            <Input id="set-timezone" value="Asia/Kolkata" readOnly className="font-mono" />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <CardTitle>CSV Export</CardTitle>
              <Badge variant="outline">Coming soon</Badge>
            </div>
            <CardDescription>
              Export functionality is not active in this demo preview.
            </CardDescription>
          </CardHeader>
          <CardFooter>
            <Button variant="outline" disabled>
              Export CSV (Coming soon)
            </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <CardTitle>Account Deletion</CardTitle>
              <Badge variant="outline">Coming soon</Badge>
            </div>
            <CardDescription>
              Available once personal sign-in and stored user profiles are enabled.
            </CardDescription>
          </CardHeader>
          <CardFooter>
            <Button variant="outline" disabled>
              Delete account (Coming soon)
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
