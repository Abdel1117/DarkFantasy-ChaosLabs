"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  designs,
  formatPrice,
  objects,
  productFor,
  worlds,
  type DesignId,
  type ObjectId,
  type World,
} from "@/lib/catalog";

const ORDER: ObjectId[] = ["desk-mat", "t-shirt", "sweatshirt", "phone-case"];
const tiles = ORDER.map((id) => objects.find((o) => o.id === id)!);

/** Choose an engraving on the left, see it on all four objects on the right. */
export function Picker() {
  const [{ now, before }, setPick] = useState<{ now: DesignId; before: DesignId | null }>({
    now: "long-commute",
    before: null,
  });
  const design = designs.find((d) => d.id === now)!;

  return (
    <div className="grid gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:items-start">
      <div className="lg:sticky lg:top-28">
        <h2 className="text-title">Pick a nightmare. Pick what it goes on.</h2>
        <fieldset className="mt-7">
          <legend className="sr-only">Engraving</legend>
          <div className="grid grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-1 lg:gap-y-7">
            {(Object.keys(worlds) as World[]).map((w) => (
              <div key={w}>
                <p className="text-[0.9375rem] text-ash">{worlds[w].name}</p>
                {designs
                  .filter((d) => d.world === w)
                  .map((d) => (
                    <label
                      key={d.id}
                      className="relative isolate -ml-3 flex min-h-11 w-fit items-center px-3 font-display text-[1.75rem] font-medium leading-none has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-bone lg:text-[2.625rem]"
                    >
                      <input
                        type="radio"
                        name="engraving"
                        value={d.id}
                        checked={d.id === now}
                        onChange={() => setPick({ now: d.id, before: now })}
                        className="peer sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 -z-10 bg-react transition-[clip-path] duration-250 ease-out [clip-path:inset(0_100%_0_0)] peer-checked:[clip-path:inset(0)] motion-reduce:transition-none"
                      />
                      <span className="pb-[0.12em] opacity-75 transition-opacity duration-150 peer-checked:opacity-100 hover:opacity-100">
                        {d.name}
                      </span>
                    </label>
                  ))}
              </div>
            ))}
          </div>
        </fieldset>
        <p className="mt-6 max-w-[44ch] lg:min-h-[4.7em]" aria-live="polite">
          {design.line}
        </p>
      </div>

      <div className="grid grid-cols-3 gap-x-3 gap-y-6 sm:gap-x-5">
        {tiles.map((o) => {
          const p = productFor(now, o.id);
          const old = before && productFor(before, o.id);
          const mat = o.id === "desk-mat";
          const sizes = mat ? "(min-width: 64rem) 58vw, 100vw" : "(min-width: 64rem) 20vw, 33vw";
          return (
            <Link
              key={o.id}
              href={`/products/${p.slug}`}
              prefetch
              className={`group block ${mat ? "col-span-3" : ""}`}
            >
              <span
                className={`relative block overflow-hidden bg-litmus ${mat ? "aspect-[2.08/1]" : "aspect-square"}`}
              >
                {old && <Image src={old.image} alt="" fill sizes={sizes} className="object-cover" />}
                <Image
                  key={p.slug}
                  src={p.image}
                  alt={p.alt}
                  fill
                  sizes={sizes}
                  className={`object-cover ${old ? "flood" : ""}`}
                />
              </span>
              <span className="mt-2.5 flex flex-col justify-between gap-x-3 sm:flex-row sm:items-baseline">
                <span className="underline decoration-transparent underline-offset-[0.3em] transition-colors duration-150 group-hover:decoration-current">
                  {o.name}
                </span>
                <span className="tabular-nums text-ash">{formatPrice(o.price)}</span>
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
