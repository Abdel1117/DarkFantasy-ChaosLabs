"use client";

import { ToteIcon } from "@phosphor-icons/react";
import { bag, countItems, useBag } from "@/lib/bag";

export function BagButton() {
  const count = countItems(useBag().lines);
  return (
    <button
      type="button"
      onClick={bag.open}
      aria-haspopup="dialog"
      aria-label={count === 0 ? "Open bag, empty" : `Open bag, ${count} ${count === 1 ? "item" : "items"}`}
      className="-mr-2 flex min-h-11 items-center gap-2 px-2 text-[0.9375rem] font-medium transition-transform duration-150 ease-out active:scale-[0.97]"
    >
      <ToteIcon size={24} aria-hidden="true" />
      <span>Bag</span>
      {count > 0 && (
        <span className="min-w-6 bg-react px-1.5 text-center text-sm font-semibold leading-6 tabular-nums">
          {count}
        </span>
      )}
    </button>
  );
}
