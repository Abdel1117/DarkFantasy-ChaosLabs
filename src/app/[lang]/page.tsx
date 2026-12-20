import type { Metadata } from "next";
import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { LitmusCanvas } from "@/components/litmus-canvas";
import { Picker } from "@/components/picker";
import { Plates } from "@/components/plates";
import { alternates, getI18n } from "@/lib/i18n-server";

export async function generateMetadata(): Promise<Metadata> {
  const { lang } = await getI18n();
  return { alternates: alternates(lang, "/") };
}

function HeroPhoto({ alt: description }: { alt: string }) {
  const common = { alt: description, sizes: "100vw", quality: 85, fetchPriority: "high" as const };
  const wide = getImageProps({ ...common, src: "/hero/hero-blue.webp", width: 2880, height: 1620 }).props;
  const { srcSet, alt, ...tall } = getImageProps({
    ...common,
    src: "/hero/hero-tall-blue.webp",
    width: 1440,
    height: 1800,
  }).props;
  return (
    <picture>
      <source media="(min-width: 64rem)" srcSet={wide.srcSet} sizes="100vw" />
      <source srcSet={srcSet} sizes="100vw" />
      <img
        {...tall}
        alt={alt}
        loading="eager"
        className="absolute inset-0 size-full object-cover object-[30%_50%]"
      />
    </picture>
  );
}

export default async function Home() {
  const { t, catalog } = await getI18n();
  const { shopHref, worlds } = catalog;
  return (
    <>
      <section
        data-litmus
        aria-labelledby="hero-title"
        className="relative flex flex-col lg:h-[calc(100dvh-4.5rem)] lg:max-h-[60rem] lg:min-h-[36rem] lg:justify-center"
      >
        <div className="relative z-copy mx-auto w-full max-w-[1440px] px-4 pb-8 pt-8 sm:px-8 lg:py-0">
          <div className="max-w-[36rem] lg:max-w-[min(42vw,38rem)]">
            <h1 id="hero-title" className="text-display">
              {t.home.title}
            </h1>
            <p className="mt-5 max-w-[42ch] text-lg lg:text-xl lg:leading-normal">{t.home.intro}</p>
            <Link href={shopHref()} data-reacts className="strip mt-8 px-8 text-lg">
              {t.common.shopAll}
            </Link>
          </div>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden bg-litmus sm:aspect-[5/4] lg:absolute lg:inset-0 lg:aspect-auto">
          <HeroPhoto alt={t.home.heroAlt} />
          <LitmusCanvas wide="/hero/hero-red.webp" tall="/hero/hero-tall-red.webp" />
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-[1440px] px-4 sm:px-8 lg:mt-36">
        <Picker />
      </section>

      <section
        aria-label={t.home.collections}
        className="mx-auto mt-28 grid max-w-[1440px] gap-x-8 gap-y-14 px-4 sm:px-8 lg:mt-40 lg:grid-cols-12"
      >
        <Link href={shopHref({ world: "fantasy" })} className="group block lg:col-span-7">
          <span className="relative block aspect-[5/4] overflow-hidden bg-litmus">
            <Image
              src="/products/long-commute-t-shirt-close.webp"
              alt={t.home.fantasyAlt}
              fill
              sizes="(min-width: 64rem) 58vw, 100vw"
              className="object-cover"
            />
          </span>
          <h2 className="mt-5 text-title">{worlds.fantasy.name}</h2>
          <p className="mt-2 max-w-[44ch] text-lg">{worlds.fantasy.line}</p>
          <span className="quiet-link mt-3 inline-block py-2 font-semibold">{t.home.fantasyLink}</span>
        </Link>
        <Link href={shopHref({ world: "science" })} className="group block lg:col-span-5 lg:mt-44">
          <span className="relative block aspect-square overflow-hidden bg-litmus">
            <Image
              src="/products/overthinker-sweatshirt-close.webp"
              alt={t.home.scienceAlt}
              fill
              sizes="(min-width: 64rem) 42vw, 100vw"
              className="object-cover"
            />
          </span>
          <h2 className="mt-5 text-title">{worlds.science.name}</h2>
          <p className="mt-2 max-w-[44ch] text-lg">{worlds.science.line}</p>
          <span className="quiet-link mt-3 inline-block py-2 font-semibold">{t.home.scienceLink}</span>
        </Link>
      </section>

      <div className="mt-28 lg:mt-40">
        <Plates />
      </div>
    </>
  );
}
