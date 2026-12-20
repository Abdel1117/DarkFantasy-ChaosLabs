"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { getWorld, worldIds, type ShopFilter } from "@/lib/catalog";
import { useI18n } from "@/lib/i18n-client";
import { ProductCard } from "./product-card";

/** All the filters live in the address bar, so a filtered view can be shared or bookmarked. */
export function ShopBrowser() {
  const { getDesign, getObject } = useI18n().catalog;
  const query = useSearchParams();
  const object = getObject(query.get("object"));
  const design = getDesign(query.get("design"));
  const world = design ? undefined : getWorld(query.get("world"));
  return <ShopView object={object?.id} design={design?.id} world={world} />;
}

export function ShopView({ object, design, world }: ShopFilter) {
  const { t, catalog } = useI18n();
  const { designs, getDesign, getObject, products, shopHref, worlds } = catalog;
  const shown = products.filter(
    (p) =>
      (!object || p.object.id === object) &&
      (!design || p.design.id === design) &&
      (!world || p.design.world === world),
  );
  const onlyMats = object === "desk-mat";
  const heading = t.shop.heading({
    object: getObject(object)?.plural,
    design: getDesign(design)?.name,
    world: world && worlds[world].name,
  });

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-1">
        <h1 className="text-title">{heading || t.shop.everything}</h1>
        <p className="pb-1 text-ash" role="status">
          {t.shop.count(shown.length)}
          {(design || world) && (
            <>
              {", "}
              <Link href={shopHref({ object })} scroll={false} className="quiet-link inline-block py-2 text-bone">
                {t.shop.clear}
              </Link>
            </>
          )}
        </p>
      </div>

      <nav
        aria-label={t.shop.filter}
        className="no-bar -mx-4 mt-6 flex gap-6 overflow-x-auto px-4 py-1 sm:-mx-8 sm:px-8 lg:gap-12"
      >
        {worldIds.map((w) => {
          const worldOn = world === w;
          return (
            <div key={w} className="shrink-0 lg:min-w-0 lg:flex-1">
              <Link
                href={shopHref({ object, world: worldOn ? undefined : w })}
                scroll={false}
                aria-current={worldOn ? "true" : undefined}
                className={`inline-flex min-h-11 items-center transition-colors duration-150 ${worldOn ? "font-semibold text-bone" : "text-ash hover:text-bone"}`}
              >
                {worlds[w].name}
              </Link>
              <ul className="flex gap-2.5">
                {designs
                  .filter((d) => d.world === w)
                  .map((d) => {
                    const on = d.id === design;
                    const faded = (design && !on) || (world && world !== w);
                    return (
                      <li key={d.id} className="w-[5.75rem] sm:w-28 lg:w-auto lg:flex-1">
                        <Link
                          href={shopHref({ object, design: on ? undefined : d.id })}
                          scroll={false}
                          aria-current={on ? "true" : undefined}
                          className="group block"
                        >
                          <span className="relative block aspect-[4/3] overflow-hidden bg-litmus lg:aspect-[2/1]">
                            <Image
                              src={`/plates/${d.id}-thumb.webp`}
                              alt=""
                              fill
                              sizes="(min-width: 64rem) 220px, 112px"
                              className={`object-cover transition-opacity duration-200 ${faded ? "opacity-45 group-hover:opacity-100" : ""}`}
                            />
                            <span
                              aria-hidden="true"
                              className={`absolute inset-0 bg-react mix-blend-multiply transition-[clip-path] duration-250 ease-out motion-reduce:transition-none ${on || worldOn ? "[clip-path:inset(0)]" : "[clip-path:inset(0_100%_0_0)]"}`}
                            />
                          </span>
                          <span
                            className={`mt-1.5 block text-[0.9375rem] leading-tight transition-colors duration-150 ${on ? "font-semibold text-bone" : "text-ash group-hover:text-bone"}`}
                          >
                            {d.name}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
              </ul>
            </div>
          );
        })}
      </nav>

      <ul
        className={`mt-10 grid grid-flow-dense gap-x-4 gap-y-9 sm:gap-y-12 lg:gap-x-6 ${onlyMats ? "md:grid-cols-2" : "grid-cols-2 lg:grid-cols-3"}`}
      >
        {shown.map((p, i) => {
          const mat = p.object.id === "desk-mat";
          const wide = onlyMats ? "alone" : design ? "row" : "span";
          const span = !mat || onlyMats ? "" : wide === "row" ? "col-span-full" : "col-span-2";
          return (
            <li key={p.slug} className={span}>
              <ProductCard
                product={p}
                wide={wide}
                eager={i < 4}
                first={i === 0}
                sizes={mat ? "(min-width: 64rem) 62vw, 100vw" : "(min-width: 64rem) 31vw, 50vw"}
              />
            </li>
          );
        })}
      </ul>
    </>
  );
}
