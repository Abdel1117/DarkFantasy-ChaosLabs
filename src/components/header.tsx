import Link from "next/link";
import { Suspense } from "react";
import { brand } from "@/lib/catalog";
import { getI18n } from "@/lib/i18n-server";
import { BagButton } from "./bag-button";
import { LangSwitch, LangSwitchFallback } from "./lang-switch";
import { SiteNav, SiteNavFallback } from "./site-nav";

export async function Header() {
  const { t, path } = await getI18n();
  return (
    <header className="sticky top-0 z-header bg-pit">
      <div className="mx-auto grid max-w-[1440px] grid-cols-[1fr_auto] items-center gap-x-6 px-4 sm:px-8 lg:h-[4.5rem] lg:grid-cols-[auto_1fr_auto]">
        <Link
          href={path("/")}
          className="flex min-h-14 items-center justify-self-start font-display text-[1.75rem] font-semibold leading-none lg:text-[2rem]"
        >
          {brand.name}
        </Link>
        <nav
          aria-label={t.nav.label}
          className="order-last col-span-2 -mx-1 min-w-0 pb-1 sm:-mx-3 lg:order-none lg:col-span-1 lg:mx-0 lg:justify-self-center lg:pb-0"
        >
          <Suspense fallback={<SiteNavFallback />}>
            <SiteNav />
          </Suspense>
        </nav>
        <div className="flex items-center gap-x-1 sm:gap-x-4">
          <Suspense fallback={<LangSwitchFallback />}>
            <LangSwitch />
          </Suspense>
          <BagButton />
        </div>
      </div>
    </header>
  );
}
