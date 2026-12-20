import type { Metadata, Viewport } from "next";
import { Grenze_Gotisch, Host_Grotesk } from "next/font/google";
import { Suspense } from "react";
import { BagDrawer } from "@/components/bag-drawer";
import { ConsentBanner } from "@/components/consent-banner";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { PointerReaction } from "@/components/pointer-reaction";
import { brand } from "@/lib/catalog";
import { LangProvider } from "@/lib/i18n-client";
import { getI18n } from "@/lib/i18n-server";
import { langs, locales } from "@/lib/lang";
import "../globals.css";

const grenze = Grenze_Gotisch({ variable: "--font-grenze", subsets: ["latin"] });
const host = Host_Grotesk({ variable: "--font-host", subsets: ["latin"] });

/** Both languages are built ahead of time. */
export const generateStaticParams = () => langs.map((lang) => ({ lang }));

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getI18n();
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
    title: { default: t.meta.title, template: `%s | ${brand.name}` },
    description: t.meta.description,
    openGraph: {
      locale: locales[lang].replace("-", "_"),
      images: [{ url: "/share.jpg", width: 1200, height: 630, alt: t.meta.shareAlt }],
    },
  };
}

export const viewport: Viewport = { themeColor: "#0b253b", colorScheme: "dark" };

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const { lang, t } = await getI18n();
  return (
    <html lang={lang} className={`${grenze.variable} ${host.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <LangProvider lang={lang}>
          <a
            href="#main"
            className="fixed left-4 top-3 z-header -translate-y-20 bg-bone px-4 py-3 font-semibold text-pit focus:translate-y-0"
          >
            {t.common.skip}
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
        </LangProvider>
        <PointerReaction />
      </body>
    </html>
  );
}
