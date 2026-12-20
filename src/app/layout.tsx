import type { Metadata } from "next";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { dmMonoFont, interFont, playfairFont } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "CAJA — Personal Finance & Planning",
    template: "%s · CAJA",
  },
  description:
    "Track every rupee. Own every decision. Multi-account INR ledger tracking and deterministic financial planning.",
  icons: {
    icon: "/brand/caja-mark.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${interFont.variable} ${playfairFont.variable} ${dmMonoFont.variable} h-full antialiased`}
    >
      <body className="bg-background text-foreground flex min-h-full flex-col">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
