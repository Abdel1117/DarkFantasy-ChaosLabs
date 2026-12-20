/** The languages of the site. Adding one here makes TypeScript list every text that still needs translating. */
export const langs = ["en", "fr"] as const;
export type Lang = (typeof langs)[number];

/** Used when a visitor's browser asks for neither. */
export const defaultLang: Lang = "en";

/** How prices and dates are written. */
export const locales: Record<Lang, string> = { en: "en-IE", fr: "fr-FR" };

export const langNames: Record<Lang, string> = { en: "English", fr: "Français" };

export const isLang = (value: string | undefined): value is Lang => langs.includes(value as Lang);

/** Remembers the language a visitor picked with the switch. Read by src/proxy.ts. */
export const LANG_COOKIE = "lang";

export const langPath = (lang: Lang, path: string) => (path === "/" ? `/${lang}` : `/${lang}${path}`);

/** A text in every language. */
export type Text = Record<Lang, string>;
