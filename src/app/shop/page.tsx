import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopBrowser, ShopView } from "@/components/shop-browser";

export const metadata: Metadata = {
  title: "Shop everything",
  description: "Six engravings, each on a T-shirt, a sweatshirt, a phone case and a desk mat.",
};

export default function ShopPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-4 pt-8 sm:px-8 lg:pt-12">
      <Suspense fallback={<ShopView />}>
        <ShopBrowser />
      </Suspense>
    </div>
  );
}
