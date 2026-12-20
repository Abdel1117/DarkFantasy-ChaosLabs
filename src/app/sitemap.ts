import type { MetadataRoute } from "next";
import { productSlugs } from "@/lib/catalog";
import { langPath, langs } from "@/lib/lang";
import { siteUrl } from "@/lib/site";

/** Every page worth finding, in each language. The checkout is left out: it is not indexed. */
const paths = ["/", "/shop", ...productSlugs.map((slug) => `/products/${slug}`), "/privacy", "/legal"];

const url = (path: string) => new URL(path, siteUrl).href;

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) =>
    langs.map((lang) => ({
      url: url(langPath(lang, path)),
      alternates: {
        languages: {
          ...Object.fromEntries(langs.map((l) => [l, url(langPath(l, path))])),
          "x-default": url(path),
        },
      },
    })),
  );
}
