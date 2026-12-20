import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense, ViewTransition } from "react";
import { ProductCard } from "@/components/product-card";
import { ProductForm } from "@/components/product-form";
import { isWide, productSlugs } from "@/lib/catalog";
import { alternates, getI18n } from "@/lib/i18n-server";
import { locales } from "@/lib/lang";

type Props = PageProps<"/[lang]/products/[slug]">;

// The catalogue is a fixed list, so every product page is built ahead of time and unknown ones are real 404s.
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return productSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, t, catalog } = await getI18n();
  const product = catalog.getProduct((await params).slug);
  if (!product) return { title: t.product.missing };
  return {
    title: product.title,
    description: product.design.line,
    alternates: alternates(lang, `/products/${product.slug}`),
    openGraph: {
      locale: locales[lang].replace("-", "_"),
      images: [{ url: product.image, alt: product.alt }],
    },
  };
}

export default function ProductPage({ params }: Props) {
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <ProductDetail params={params} />
    </Suspense>
  );
}

const layout =
  "mx-auto grid max-w-[1440px] gap-x-12 gap-y-7 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:px-8 lg:pt-4";

async function ProductSkeleton() {
  const { t } = await getI18n();
  return (
    <div className={layout}>
      <div className="aspect-square bg-litmus" />
      <div className="px-4 sm:px-8 lg:px-0 lg:pt-4">
        <div className="h-14 w-3/5 bg-deep" />
        <div className="mt-4 h-6 w-2/5 bg-deep" />
        <div className="mt-8 h-24 bg-deep" />
      </div>
      <span className="sr-only">{t.product.loading}</span>
    </div>
  );
}

async function ProductDetail({ params }: Pick<Props, "params">) {
  const { t, catalog } = await getI18n();
  const { designs, getProduct, objects, productFor } = catalog;
  const product = getProduct((await params).slug);
  if (!product) notFound();
  const { design, object, slug } = product;
  const mat = isWide(object.id);
  const others = designs.filter((d) => d.id !== design.id).map((d) => productFor(d.id, object.id));
  const shot = "relative shrink-0 snap-center overflow-hidden bg-litmus w-[92%] lg:w-full";

  return (
    <>
      <div className={layout}>
        <div
          className="no-bar flex snap-x snap-mandatory gap-2 overflow-x-auto overscroll-x-contain -outline-offset-2 lg:grid lg:snap-none lg:gap-5 lg:overflow-visible"
          role="group"
          aria-label={t.product.photos}
          // On phones the photos scroll sideways, and the keyboard has to be able to scroll them too.
          tabIndex={0}
        >
          <div className={`${shot} aspect-square ${mat ? "lg:aspect-[2.08/1]" : ""}`}>
            <ViewTransition name={`photo-${slug}`} share="photo" default="none">
              <Image
                src={product.image}
                alt={product.alt}
                fill
                loading="eager"
                fetchPriority="high"
                quality={85}
                sizes="(min-width: 64rem) 56vw, 92vw"
                className={mat ? "object-contain lg:object-cover" : "object-cover"}
              />
            </ViewTransition>
          </div>
          <div className={`${shot} aspect-square ${mat ? "lg:aspect-[4/3]" : ""}`}>
            <Image
              src={product.closeUp}
              alt={product.closeUpAlt}
              fill
              // A desk mat's close-up is on the first screen of large screens, right under the photo.
              loading={mat ? "eager" : "lazy"}
              quality={85}
              sizes="(min-width: 64rem) 56vw, 92vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="px-4 sm:px-8 lg:px-0">
          <div className="lg:sticky lg:top-24 lg:max-w-[30rem] lg:pt-4">
            <h1>
              <span className="block text-title">{design.name}</span>
              <span className="mt-2 flex items-baseline justify-between gap-4 font-sans text-xl font-normal">
                <span>{object.name}</span>
                <span className="font-semibold tabular-nums">{product.price}</span>
              </span>
            </h1>
            <p className="mt-5 max-w-[46ch] text-lg">{design.line}</p>

            <div className="mt-7">
              <ProductForm key={slug} slug={slug} objectId={object.id} />
            </div>

            <nav aria-label={t.product.otherThings(design.name)} className="mt-9">
              <p className="font-semibold">{t.product.somethingElse}</p>
              <ul className="mt-2.5 grid grid-cols-4 gap-2">
                {objects.map((o) => {
                  const p = productFor(design.id, o.id);
                  const on = o.id === object.id;
                  return (
                    <li key={o.id}>
                      <Link
                        href={p.href}
                        prefetch
                        scroll={false}
                        aria-current={on ? "page" : undefined}
                        className="group block"
                      >
                        <span className="relative block aspect-square overflow-hidden bg-litmus">
                          <Image
                            src={isWide(o.id) ? p.closeUp : p.image}
                            alt=""
                            fill
                            sizes="120px"
                            className="object-cover"
                          />
                          <span
                            aria-hidden="true"
                            className={`absolute inset-x-0 bottom-0 h-1.5 origin-left bg-react-edge transition-transform duration-200 ease-out ${on ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
                          />
                        </span>
                        <span className={`mt-1.5 block text-sm leading-tight ${on ? "font-semibold" : "text-ash"}`}>
                          {o.name}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

          </div>
        </div>
      </div>

      <section
        aria-labelledby="origin-title"
        className="mx-auto mt-24 grid max-w-[1440px] items-center gap-x-14 gap-y-8 px-4 sm:px-8 lg:mt-36 lg:grid-cols-[auto_minmax(0,1fr)]"
      >
        <Image
          src={`/plates/${design.id}.webp`}
          alt={t.product.originalAlt(design.depicts)}
          width={design.source.width}
          height={design.source.height}
          sizes="(min-width: 64rem) 760px, 100vw"
          className="h-auto max-h-[38rem] w-auto max-w-full bg-litmus lg:max-w-[46rem]"
        />
        <div className="max-w-[34rem]">
          <h2 id="origin-title" className="text-title">
            {t.product.original}
          </h2>
          <p className="mt-5 text-lg">
            <cite className="font-semibold not-italic">{design.source.title}</cite>
            <span className="block text-ash">
              {design.source.maker}, {design.source.date}
            </span>
          </p>
          <p className="mt-4 text-lg">{design.source.note}</p>
          <p className="mt-4 text-ash">{design.source.held}</p>
        </div>
      </section>

      <section aria-labelledby="more-title" className="mx-auto mt-24 max-w-[1440px] px-4 sm:px-8 lg:mt-36">
        <h2 id="more-title" className="text-title">
          {t.product.more(object.plural)}
        </h2>
        <ul className="no-bar -mx-4 mt-8 flex snap-x snap-proximity gap-4 overflow-x-auto px-4 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0">
          {others.map((p) => (
            <li key={p.slug} className={`shrink-0 snap-center ${mat ? "w-[80%]" : "w-[60%]"} sm:w-[38%] lg:w-auto`}>
              <ProductCard product={p} wide="alone" morph={false} sizes="(min-width: 64rem) 18vw, 70vw" />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
