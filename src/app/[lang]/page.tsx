import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { LitmusCanvas } from "@/components/litmus-canvas";
import { Picker } from "@/components/picker";
import { Plates } from "@/components/plates";
import { shopHref, worlds } from "@/lib/catalog";

const HERO_ALT =
  "A black T-shirt with a plague doctor, a bone-white sweatshirt covered in demons, a skeleton phone case and a desk mat showing an early electrical experiment, laid out on blue paper";

function HeroPhoto() {
  const common = { alt: HERO_ALT, sizes: "100vw", quality: 85, fetchPriority: "high" as const };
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

export default function Home() {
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
              Wear the experiment that went wrong.
            </h1>
            <p className="mt-5 max-w-[42ch] text-lg lg:text-xl lg:leading-normal">
              T-shirts, sweatshirts, phone cases and desk mats, printed with real engravings of monsters and
              terrible science.
            </p>
            <Link href="/shop" data-reacts className="strip mt-8 px-8 text-lg">
              Shop everything
            </Link>
          </div>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden bg-litmus sm:aspect-[5/4] lg:absolute lg:inset-0 lg:aspect-auto">
          <HeroPhoto />
          <LitmusCanvas wide="/hero/hero-red.webp" tall="/hero/hero-tall-red.webp" />
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-[1440px] px-4 sm:px-8 lg:mt-36">
        <Picker />
      </section>

      <section
        aria-label="Two collections"
        className="mx-auto mt-28 grid max-w-[1440px] gap-x-8 gap-y-14 px-4 sm:px-8 lg:mt-40 lg:grid-cols-12"
      >
        <Link href={shopHref({ world: "fantasy" })} className="group block lg:col-span-7">
          <span className="relative block aspect-[5/4] overflow-hidden bg-litmus">
            <Image
              src="/products/long-commute-t-shirt-close.webp"
              alt="Close view of a black T-shirt printed with Dürer’s knight, Death and the Devil"
              fill
              sizes="(min-width: 64rem) 58vw, 100vw"
              className="object-cover"
            />
          </span>
          <h2 className="mt-5 text-title">{worlds.fantasy.name}</h2>
          <p className="mt-2 max-w-[44ch] text-lg">{worlds.fantasy.line}</p>
          <span className="quiet-link mt-3 inline-block py-2 font-semibold">Shop dark fantasy</span>
        </Link>
        <Link href={shopHref({ world: "science" })} className="group block lg:col-span-5 lg:mt-44">
          <span className="relative block aspect-square overflow-hidden bg-litmus">
            <Image
              src="/products/overthinker-sweatshirt-close.webp"
              alt="Close view of a black sweatshirt printed with a skeleton resting its hand on a skull"
              fill
              sizes="(min-width: 64rem) 42vw, 100vw"
              className="object-cover"
            />
          </span>
          <h2 className="mt-5 text-title">{worlds.science.name}</h2>
          <p className="mt-2 max-w-[44ch] text-lg">{worlds.science.line}</p>
          <span className="quiet-link mt-3 inline-block py-2 font-semibold">Shop crazy science</span>
        </Link>
      </section>

      <div className="mt-28 lg:mt-40">
        <Plates />
      </div>
    </>
  );
}
