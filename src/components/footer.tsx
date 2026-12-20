import Link from "next/link";
import { brand, worldIds } from "@/lib/catalog";
import { getI18n } from "@/lib/i18n-server";
import { CookieSettingsButton } from "./consent-banner";

const link = "quiet-link inline-flex min-h-11 items-center decoration-transparent hover:decoration-current";

export async function Footer() {
  const { t, catalog, path } = await getI18n();
  const { objects, shopHref, worlds } = catalog;
  return (
    <footer className="mt-28 bg-deep lg:mt-40">
      <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-x-10 gap-y-10 px-4 py-14 sm:px-8 md:grid-cols-[1.6fr_1fr_1fr] lg:py-20">
        <div className="col-span-2 md:col-span-1">
          <p className="font-display text-title font-semibold">{brand.name}</p>
          <p className="mt-3 max-w-[40ch] text-lg">{catalog.tagline}</p>
          <p className="mt-8 max-w-[52ch] text-[0.9375rem] text-ash">{t.footer.credit}</p>
        </div>
        <nav aria-label={t.footer.products}>
          <ul>
            {objects.map((o) => (
              <li key={o.id}>
                <Link href={shopHref({ object: o.id })} className={link}>
                  {o.plural}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={t.footer.collections}>
          <ul>
            {worldIds.map((w) => (
              <li key={w}>
                <Link href={shopHref({ world: w })} className={link}>
                  {worlds[w].name}
                </Link>
              </li>
            ))}
            <li>
              <Link href={shopHref()} className={link}>
                {t.footer.everything}
              </Link>
            </li>
          </ul>
        </nav>
        <nav aria-label={t.footer.legal} className="col-span-full border-t border-line pt-4">
          <ul className="flex flex-wrap gap-x-8 text-[0.9375rem]">
            <li>
              <Link href={path("/privacy")} className={link}>
                {t.footer.privacy}
              </Link>
            </li>
            <li>
              <Link href={path("/legal")} className={link}>
                {t.footer.notice}
              </Link>
            </li>
            <li>
              <CookieSettingsButton className={link}>{t.footer.cookies}</CookieSettingsButton>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
