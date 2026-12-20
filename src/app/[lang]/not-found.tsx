import Image from "next/image";
import Link from "next/link";
import { getI18n } from "@/lib/i18n-server";

export default async function NotFound() {
  const { t, catalog } = await getI18n();
  return (
    <div className="mx-auto grid max-w-[1440px] items-center gap-x-14 gap-y-10 px-4 pt-10 sm:px-8 lg:grid-cols-2 lg:pt-16">
      <div>
        <h1 className="text-display">{t.notFound.heading}</h1>
        <p className="mt-5 text-lg">{t.notFound.text}</p>
        <Link href={catalog.shopHref()} data-reacts className="strip mt-8">
          {t.common.shopAll}
        </Link>
      </div>
      <Image
        src="/products/overthinker-sweatshirt-close.webp"
        alt={t.notFound.alt}
        width={1400}
        height={1400}
        sizes="(min-width: 64rem) 46vw, 100vw"
        className="aspect-square w-full bg-litmus object-cover"
      />
    </div>
  );
}
