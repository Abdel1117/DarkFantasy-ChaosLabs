import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { i18n } from "./i18n";
import { isLang, langPath, langs, type Lang } from "./lang";

/** The language of the current address, with its texts. For Server Components only. */
export async function getI18n() {
  const current = await lang();
  if (!isLang(current)) notFound();
  return i18n[current];
}

/** Tells search engines that the same page exists in the other languages. */
export const alternates = (lang: Lang, path: string): Metadata["alternates"] => ({
  canonical: langPath(lang, path),
  languages: { ...Object.fromEntries(langs.map((l) => [l, langPath(l, path)])), "x-default": path },
});
