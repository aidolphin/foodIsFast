import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "../components/cart-context";
import { CartDrawer } from "../components/cart-drawer";
import { ChromeTop, ChromeBottom } from "../components/chrome";

export const metadata: Metadata = {
  title: "Orico One | Fast Food Delivery in Pokhara",
  description: "Order Mo:Mo, burgers, rolls, chowmein and fast-food favourites for home delivery from Orico One in Pokhara.",
  manifest: "/manifest.webmanifest",
  openGraph: { title: "Orico One | Fast Food Delivery in Pokhara", description: "Order Mo:Mo, burgers, rolls, chowmein and fast-food favourites for home delivery from Orico One in Pokhara.", type: "website" },
  other: { "codex-preview": "development" },
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <CartProvider>
          <ChromeTop />
          {children}
          <CartDrawer />
          <ChromeBottom />
        </CartProvider>
        <script src="/register-sw.js" defer />
      </body>
    </html>
  );
}
