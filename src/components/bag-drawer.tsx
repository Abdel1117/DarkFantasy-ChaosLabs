"use client";

import { MinusIcon, PlusIcon, XIcon } from "@phosphor-icons/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment, useEffect, useRef } from "react";
import { bag, countItems, MAX_QTY, subtotal, useBag, type BagLine } from "@/lib/bag";
import { isWide } from "@/lib/catalog";
import { useI18n } from "@/lib/i18n-client";

const square =
  "grid size-11 place-items-center transition-[background-color,transform] duration-150 ease-out hover:bg-litmus active:scale-[0.94] disabled:opacity-40 disabled:hover:bg-transparent";

function Line({ line }: { line: BagLine }) {
  const { t, catalog } = useI18n();
  const product = catalog.getProduct(line.slug);
  if (!product) return null;
  const { object, design } = product;
  return (
    <li className="grid grid-cols-[6rem_1fr] gap-4">
      <Link href={product.href} onClick={bag.close} tabIndex={-1} aria-hidden="true">
        <Image
          src={product.image}
          alt=""
          width={192}
          height={192}
          className={`aspect-square bg-litmus object-cover ${isWide(object.id) ? "object-left" : ""}`}
        />
      </Link>
      <div className="flex min-w-0 flex-col">
        <div className="flex items-baseline justify-between gap-4">
          <Link
            href={product.href}
            onClick={bag.close}
            className="font-display text-2xl font-medium leading-tight"
          >
            {design.name}
          </Link>
          <span className="tabular-nums">{catalog.formatPrice(object.price * line.qty)}</span>
        </div>
        <p className="text-[0.9375rem] text-ash">
          {object.name}, {line.option}
        </p>
        <div className="mt-auto flex items-center justify-between pt-2">
          <div className="-ml-3 flex items-center">
            <button
              type="button"
              className={square}
              aria-label={t.bag.fewer(product.title)}
              onClick={() => bag.setQty(line.slug, line.option, line.qty - 1)}
            >
              <MinusIcon size={16} weight="bold" aria-hidden="true" />
            </button>
            <span className="w-7 text-center tabular-nums" aria-label={t.bag.quantity(line.qty)}>
              {line.qty}
            </span>
            <button
              type="button"
              className={square}
              disabled={line.qty >= MAX_QTY}
              aria-label={t.bag.more(product.title)}
              onClick={() => bag.setQty(line.slug, line.option, line.qty + 1)}
            >
              <PlusIcon size={16} weight="bold" aria-hidden="true" />
            </button>
          </div>
          <button
            type="button"
            className="quiet-link -mr-2 min-h-11 px-2 text-[0.9375rem] text-ash"
            onClick={() => bag.remove(line.slug, line.option)}
          >
            {t.bag.remove}<span className="sr-only"> {product.title}</span>
          </button>
        </div>
      </div>
    </li>
  );
}

export function BagDrawer() {
  const { t, catalog, path } = useI18n();
  const { lines, open, removed } = useBag();
  const ref = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const gone = removed ? catalog.getProduct(removed.line.slug) : undefined;

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  // Following a link out of the bag closes it.
  useEffect(() => bag.close, [pathname]);

  const undo = removed && gone && (
    <li className="flex items-center justify-between gap-4 bg-litmus py-1 pl-4 pr-2">
      <span className="min-w-0 truncate text-[0.9375rem]">{t.bag.removed(gone.title)}</span>
      <button type="button" onClick={bag.undo} className="quiet-link min-h-11 px-2 font-semibold">
        {t.bag.undo}
      </button>
    </li>
  );

  return (
    <dialog
      ref={ref}
      onClose={bag.close}
      onClick={(e) => e.target === e.currentTarget && bag.close()}
      aria-labelledby="bag-title"
      className="drawer fixed inset-y-0 left-auto right-0 m-0 h-dvh max-h-none w-full max-w-[28rem] overscroll-contain bg-deep text-bone"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between py-3 pl-6 pr-3">
          <h2 id="bag-title" className="text-[2rem] leading-none">
            {t.bag.title}
          </h2>
          <button type="button" onClick={bag.close} className={square} aria-label={t.bag.close}>
            <XIcon size={22} aria-hidden="true" />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col px-6 pb-6">
            {undo && <ul className="mb-8">{undo}</ul>}
            <div className="my-auto">
              <p className="font-display text-[2rem] font-medium leading-tight">{t.bag.empty}</p>
              <p className="mt-2 max-w-[32ch] text-ash">{t.bag.emptyHint(catalog.products.length)}</p>
              <Link href={catalog.shopHref()} onClick={bag.close} data-reacts className="strip mt-6">
                {t.common.shopAll}
              </Link>
            </div>
          </div>
        ) : (
          <>
            <ul className="flex flex-1 flex-col gap-7 overflow-y-auto overscroll-contain px-6 py-4">
              {lines.map((l, i) => (
                <Fragment key={`${l.slug}/${l.option}`}>
                  {removed?.index === i && undo}
                  <Line line={l} />
                </Fragment>
              ))}
              {removed && removed.index >= lines.length && undo}
            </ul>
            <div className="border-t border-line px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-5">
              <p className="flex items-baseline justify-between text-lg font-semibold">
                <span>{t.bag.subtotal}</span>
                <span className="tabular-nums">{catalog.formatPrice(subtotal(lines))}</span>
              </p>
              <Link href={path("/checkout")} onClick={bag.close} data-reacts className="strip mt-4 w-full">
                {t.bag.checkout}
              </Link>
            </div>
          </>
        )}
      </div>
      <p className="sr-only" role="status">
        {gone ? t.bag.removed(gone.title) : t.bag.status(countItems(lines))}
      </p>
    </dialog>
  );
}
