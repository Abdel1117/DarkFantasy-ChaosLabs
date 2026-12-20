import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { isWide, type Product } from "@/lib/catalog";

type Props = {
  product: Product;
  /** Grid columns a desk mat takes up. */
  wide?: "span" | "alone" | "row";
  sizes: string;
  eager?: boolean;
  /** The first photo on the page: fetched before the other images. */
  first?: boolean;
  morph?: boolean;
  /** What the heading says. The other half goes underneath. */
  lead?: "design" | "object";
};

const frame = {
  span: "pb-[calc(50%-0.5rem)] lg:pb-[calc(50%-0.75rem)]",
  alone: "aspect-[2/1]",
  row: "aspect-[2.08/1]",
  square: "aspect-square",
};

export function ProductCard({
  product,
  wide = "span",
  sizes,
  eager,
  first,
  morph = true,
  lead = "design",
}: Props) {
  const { design, object, slug } = product;
  const mat = isWide(object.id);
  const span = !mat || wide === "alone" ? "" : wide === "row" ? "col-span-full" : "col-span-2";
  const photo = (
    <Image
      src={product.image}
      alt={product.alt}
      fill
      sizes={sizes}
      loading={eager || first ? "eager" : "lazy"}
      fetchPriority={first ? "high" : undefined}
      className="object-cover"
    />
  );
  return (
    <Link href={product.href} prefetch className={`group block ${span}`}>
      <span
        data-reacts
        className={`relative block overflow-hidden bg-litmus ${mat ? frame[wide] : frame.square}`}
      >
        {morph ? (
          <ViewTransition name={`photo-${slug}`} share="photo" default="none">
            {photo}
          </ViewTransition>
        ) : (
          photo
        )}
        <span aria-hidden="true" className="reveal absolute inset-0 hidden [@media(hover:hover)]:block">
          <Image
            src={product.closeUp}
            alt=""
            fill
            sizes={sizes}
            className={`object-cover ${mat ? "object-[50%_62%]" : ""}`}
          />
        </span>
      </span>
      <span className="mt-3 flex items-baseline justify-between gap-3">
        <span className="font-display text-name font-medium">
          {lead === "design" ? design.name : object.name}
        </span>
        <span className="tabular-nums">{product.price}</span>
      </span>
      <span className="block text-[0.9375rem] text-ash">
        {lead === "design" ? object.name : design.name}
      </span>
    </Link>
  );
}
