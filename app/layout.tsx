import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://carboknot-demo.vercel.app"),
  title: {
    default: "Carboknot — Carbon receipts at checkout",
    template: "%s · Carboknot",
  },
  description:
    "A browser extension that prints a peer-reviewed carbon receipt at the point of purchase. Local-first, zero telemetry, EXIOBASE spend-based LCA.",
  keywords: [
    "carbon footprint",
    "browser extension",
    "EXIOBASE",
    "Climatiq",
    "LCA",
    "spend-based",
    "carbon receipt",
    "local-first",
  ],
  authors: [{ name: "Carboknot" }],
  openGraph: {
    type: "website",
    title: "Carboknot — Carbon receipts at checkout",
    description:
      "Live dashboard demo. Local-first carbon footprint tracking with peer-reviewed LCA.",
    siteName: "Carboknot",
  },
  twitter: {
    card: "summary_large_image",
    title: "Carboknot — Carbon receipts at checkout",
    description:
      "Live dashboard demo. Local-first carbon footprint tracking with peer-reviewed LCA.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${inter.variable} ${jetbrainsMono.variable}`}>
      <body
        className="antialiased text-zinc-100"
        style={{ fontFamily: "var(--font-inter), -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}
      >
        {children}
      </body>
    </html>
  );
}
