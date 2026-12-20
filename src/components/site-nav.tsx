"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { getDesign, getProduct, objects, shopHref, type ObjectId } from "@/lib/catalog";

type Current = ObjectId | "all" | null;

const base =
  "relative flex min-h-11 items-center whitespace-nowrap px-1 text-[clamp(0.8125rem,3.85vw,0.9375rem)] transition-colors duration-150 sm:px-3";

function Links({ current, design }: { current: Current; design?: ReturnType<typeof getDesign> }) {
  const items: { id: ObjectId | "all"; label: string; href: string }[] = [
    { id: "all", label: "All", href: shopHref({ design: design?.id }) },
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
  const path = usePathname();
  const query = useSearchParams();
  if (path === "/shop") {
    const object = objects.find((o) => o.id === query.get("object"));
    // Keep the chosen engraving while moving between objects.
    return <Links current={object?.id ?? "all"} design={getDesign(query.get("design"))} />;
  }
  if (path.startsWith("/products/")) {
    return <Links current={getProduct(path.split("/")[2])?.object.id ?? null} />;
  }
  return <Links current={null} />;
}

export function SiteNavFallback() {
  return <Links current={null} />;
}
