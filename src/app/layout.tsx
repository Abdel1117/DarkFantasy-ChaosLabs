import type { Metadata, Viewport } from "next";
import { Grenze_Gotisch, Host_Grotesk } from "next/font/google";
import { Suspense } from "react";
import { BagDrawer } from "@/components/bag-drawer";
import { ConsentBanner } from "@/components/consent-banner";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { PointerReaction } from "@/components/pointer-reaction";
import { brand } from "@/lib/catalog";
import "./globals.css";

const grenze = Grenze_Gotisch({ variable: "--font-grenze", subsets: ["latin"] });
const host = Host_Grotesk({ variable: "--font-host", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: `${brand.name}: dark fantasy and crazy science merch`, template: `%s | ${brand.name}` },
  description:
    "T-shirts, sweatshirts, phone cases and desk mats printed with real engravings of monsters and terrible science.",
};

export const viewport: Viewport = { themeColor: "#0b253b", colorScheme: "dark" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${grenze.variable} ${host.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="fixed left-4 top-3 z-header -translate-y-20 bg-bone px-4 py-3 font-semibold text-pit focus:translate-y-0"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <ConsentBanner />
        <Suspense fallback={null}>
          <BagDrawer />
        </Suspense>
        <PointerReaction />
      </body>
    </html>
  );
}
