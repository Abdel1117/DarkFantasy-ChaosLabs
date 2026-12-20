import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="mx-auto grid max-w-[1440px] items-center gap-x-14 gap-y-10 px-4 pt-10 sm:px-8 lg:grid-cols-2 lg:pt-16">
      <div>
        <h1 className="text-display">This page did not survive the test.</h1>
        <p className="mt-5 text-lg">The address is wrong, or the thing it pointed to is gone.</p>
        <Link href="/shop" data-reacts className="strip mt-8">
          Shop everything
        </Link>
      </div>
      <Image
        src="/products/overthinker-sweatshirt-close.webp"
        alt="A skeleton resting its chin on its hand, printed on a black sweatshirt"
        width={1400}
        height={1400}
        sizes="(min-width: 64rem) 46vw, 100vw"
        className="aspect-square w-full bg-litmus object-cover"
      />
    </div>
  );
}
