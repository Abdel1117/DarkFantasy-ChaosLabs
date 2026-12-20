import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopBrowser, ShopView } from "@/components/shop-browser";
import { alternates, getI18n } from "@/lib/i18n-server";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getI18n();
  return { title: t.shop.title, description: t.shop.description, alternates: alternates(lang, "/shop") };
}

export default function ShopPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-4 pt-8 sm:px-8 lg:pt-12">
      <Suspense fallback={<ShopView />}>
        <ShopBrowser />
      </Suspense>
    </div>
  );
}
