"use client";

import Image from "next/image";
import Link from "next/link";
import { bag, subtotal, useBag } from "@/lib/bag";
import { formatPrice, getProduct, isWide } from "@/lib/catalog";

/**
 * TODO: connect a payment provider here (Stripe Checkout, Shopify, and so on).
 * Until then this page says so plainly and never asks for card details.
 */
export function CheckoutSummary() {
  const { lines } = useBag();

  if (lines.length === 0) {
    return (
      <>
        <p className="mt-4 text-lg">Your bag is empty, so there is nothing to pay for.</p>
        <Link href="/shop" data-reacts className="strip mt-7">
          Shop everything
        </Link>
      </>
    );
  }

  return (
    <>
      <ul className="mt-8 space-y-5">
        {lines.map((l) => {
          const p = getProduct(l.slug);
          if (!p) return null;
          return (
            <li key={`${l.slug}/${l.option}`} className="grid grid-cols-[4.5rem_1fr_auto] items-center gap-4">
              <Image
                src={p.image}
                alt=""
                width={144}
                height={144}
                className={`aspect-square bg-litmus object-cover ${isWide(p.object.id) ? "object-left" : ""}`}
              />
              <div>
                <p className="font-display text-2xl font-medium leading-tight">{p.design.name}</p>
                <p className="text-[0.9375rem] text-ash">
                  {p.object.name}, {l.option}, quantity {l.qty}
                </p>
              </div>
              <p className="tabular-nums">{formatPrice(p.object.price * l.qty)}</p>
            </li>
          );
        })}
      </ul>
      <p className="mt-7 flex justify-between border-t border-line pt-5 text-lg font-semibold">
        <span>Subtotal</span>
        <span className="tabular-nums">{formatPrice(subtotal(lines))}</span>
      </p>
      <div className="mt-8 bg-deep p-6">
        <h2 className="text-name">We are not taking payments yet</h2>
        <p className="mt-2 max-w-[52ch]">
          The shop is not open for orders. Your bag is saved on this device and will still be here when it is.
        </p>
        <button type="button" onClick={bag.open} className="quiet-link mt-2 min-h-11 font-semibold">
          Edit your bag
        </button>
      </div>
    </>
  );
}
