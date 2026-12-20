"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import type { Design, ObjectId } from "@/lib/catalog";
import { useI18n } from "@/lib/i18n-client";

type Current = ObjectId | "all" | null;

const base =
  "relative flex min-h-11 items-center whitespace-nowrap px-1 text-[clamp(0.8125rem,3.85vw,0.9375rem)] transition-colors duration-150 sm:px-3";

function Links({ current, design }: { current: Current; design?: Design }) {
  const { t, catalog } = useI18n();
  const { objects, shopHref } = catalog;
  const items: { id: ObjectId | "all"; label: string; href: string }[] = [
    { id: "all", label: t.nav.all, href: shopHref({ design: design?.id }) },
    ...objects.map((o) => ({
      id: o.id,
      label: o.plural,
      href: shopHref({ object: o.id, design: design?.id }),
    })),
  ];
  return (
    <ul className="no-bar flex items-center justify-between overflow-x-auto lg:justify-start lg:gap-1">
      {items.map((item) => {
        const on = item.id === current;
        return (
          <li key={item.id}>
            <Link
              href={item.href}
              aria-current={on ? "page" : undefined}
              className={`${base} ${on ? "text-bone" : "text-ash hover:text-bone"}`}
            >
              {item.label}
              <span
                aria-hidden="true"
                className={`absolute inset-x-1 bottom-1.5 h-[3px] origin-left bg-react-edge transition-transform duration-200 ease-out sm:inset-x-3 ${on ? "scale-x-100" : "scale-x-0"}`}
              />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function SiteNav() {
  const { getDesign, getObject, getProduct } = useI18n().catalog;
  const [, , section, slug] = usePathname().split("/");
  const query = useSearchParams();
  if (section === "shop") {
    const object = getObject(query.get("object"));
    // Keep the chosen engraving while moving between objects.
    return <Links current={object?.id ?? "all"} design={getDesign(query.get("design"))} />;
  }
  if (section === "products") {
    return <Links current={getProduct(slug)?.object.id ?? null} />;
  }
  return <Links current={null} />;
}

export function SiteNavFallback() {
  return <Links current={null} />;
}
