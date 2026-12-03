import type { Metadata, Viewport } from "next";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource-variable/inter";
import "./globals.css";
import { Header } from "@/components/Header";
import { CartDrawer } from "@/components/CartDrawer";
import { Cursor } from "@/components/Cursor";
import { Footer } from "@/components/Footer";
import { SITE_URL } from "@/lib/catalog";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "AURELITH — Rare Natural Gemstones", template: "%s · AURELITH" },
  description:
    "Rare natural sapphires, emeralds, rubies and spinels, each one of one, traced from mine to hand. Insured U.S. shipping and independent reports.",
  openGraph: { type: "website", siteName: "AURELITH", title: "AURELITH — Light, unearthed." },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#07060a", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <CartDrawer />
        <Cursor />
      </body>
    </html>
  );
}
