"use client";

import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { DesignId } from "@/lib/catalog";
import { useI18n } from "@/lib/i18n-client";

const button =
  "grid size-12 place-items-center border border-line transition-[background-color,transform,opacity] duration-150 ease-out hover:bg-litmus active:scale-[0.95] disabled:opacity-35 disabled:hover:bg-transparent";

const ORDER: DesignId[] = ["bad-company", "long-commute", "pool-party", "house-call", "overthinker", "jump-start"];

/** The original engravings, oldest first, in a strip that scrolls sideways. */
export function Plates() {
  const { t, catalog } = useI18n();
  const plates = ORDER.map((id) => catalog.getDesign(id)!);
  const strip = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = strip.current;
    if (!el) return;
    const ends = [el.firstElementChild!, el.lastElementChild!];
    const io = new IntersectionObserver(
      (entries) =>
        setEdge((was) => {
          const next = { ...was };
          for (const e of entries) {
            if (e.target === ends[0]) next.start = e.intersectionRatio > 0.95;
            else next.end = e.intersectionRatio > 0.95;
          }
          return next;
        }),
      { root: el, threshold: [0, 0.95, 1] },
    );
    ends.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  const move = (dir: 1 | -1) => {
    const el = strip.current;
    if (!el) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.6, behavior: calm ? "auto" : "smooth" });
  };

  return (
    <section aria-labelledby="plates-title" className="overflow-hidden">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-end justify-between gap-x-10 gap-y-6 px-4 sm:px-8">
        <div className="max-w-[46rem]">
          <h2 id="plates-title" className="text-title">
            {t.plates.title}
          </h2>
          <p className="mt-4 max-w-[58ch] text-lg">{t.plates.text}</p>
        </div>
        <div className="hidden gap-2 sm:flex">
          <button type="button" className={button} onClick={() => move(-1)} disabled={edge.start} aria-label={t.plates.earlier}>
            <ArrowLeftIcon size={20} aria-hidden="true" />
          </button>
          <button type="button" className={button} onClick={() => move(1)} disabled={edge.end} aria-label={t.plates.later}>
            <ArrowRightIcon size={20} aria-hidden="true" />
          </button>
        </div>
      </div>
      <ul
        ref={strip}
        tabIndex={0}
        aria-label={t.plates.label}
        className="no-bar mt-10 flex snap-x snap-proximity gap-5 overflow-x-auto overscroll-x-contain scroll-pl-4 px-4 pb-2 -outline-offset-2 sm:scroll-pl-8 sm:gap-8 sm:px-8 min-[1440px]:scroll-pl-[calc((100vw-1440px)/2+2rem)] min-[1440px]:px-[calc((100vw-1440px)/2+2rem)]"
      >
        {plates.map((d) => (
          <li key={d.id} className="flex shrink-0 snap-start flex-col">
            <Image
              src={`/plates/${d.id}.webp`}
              alt={t.plates.alt(d.depicts)}
              width={d.source.width}
              height={d.source.height}
              // The height is fixed (24rem at most, 36rem on large screens), so the width follows the plate's shape.
              sizes={`(min-width: 64rem) ${Math.ceil((576 * d.source.width) / d.source.height)}px, ${Math.ceil((384 * d.source.width) / d.source.height)}px`}
              className="h-[clamp(17rem,48vh,24rem)] lg:h-[clamp(20rem,62vh,36rem)] w-auto max-w-none bg-litmus"
            />
            <p className="mt-3 w-0 min-w-full leading-snug">
              {d.source.title}
              <span className="block text-ash">
                {d.source.maker}, {d.source.date}
              </span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
