"use client";

import { ToteIcon } from "@phosphor-icons/react";
import { bag, countItems, useBag } from "@/lib/bag";
import { useI18n } from "@/lib/i18n-client";

export function BagButton() {
  const { t } = useI18n();
  const count = countItems(useBag().lines);
  return (
    <button
      type="button"
      onClick={bag.open}
      aria-haspopup="dialog"
      aria-label={t.bag.open(count)}
      className="-mr-2 flex min-h-11 items-center gap-2 px-2 text-[0.9375rem] font-medium transition-transform duration-150 ease-out active:scale-[0.97]"
    >
      <ToteIcon size={24} aria-hidden="true" />
      {/* The space is not drawn between flex items, but makes the button's text "Bag 1", not "Bag1". */}
      <span className="max-[22.4rem]:hidden">{t.bag.name}</span>{" "}
      {count > 0 && (
        <span className="min-w-6 bg-react px-1.5 text-center text-sm font-semibold leading-6 tabular-nums">
          {count}
        </span>
      )}
    </button>
  );
}
