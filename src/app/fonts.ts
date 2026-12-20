import localFont from "next/font/local";

export const interFont = localFont({
  src: [
    {
      path: "../assets/fonts/inter/inter-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../assets/fonts/inter/inter-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../assets/fonts/inter/inter-600.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-inter",
  display: "swap",
  fallback: ["system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
});

export const playfairFont = localFont({
  src: [
    {
      path: "../assets/fonts/playfair-display/playfair-display-400-italic.woff2",
      weight: "400",
      style: "italic",
    },
    {
      path: "../assets/fonts/playfair-display/playfair-display-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../assets/fonts/playfair-display/playfair-display-600.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-playfair",
  display: "swap",
  fallback: ["Georgia", "Cambria", "Times New Roman", "serif"],
});

export const dmMonoFont = localFont({
  src: [
    {
      path: "../assets/fonts/dm-mono/dm-mono-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../assets/fonts/dm-mono/dm-mono-500.woff2",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-dm-mono",
  display: "swap",
  fallback: ["ui-monospace", "Cascadia Mono", "Consolas", "monospace"],
});
