import { en, type Messages } from "@/messages/en";
import { fr } from "@/messages/fr";
import { catalogs } from "./catalog";
import { langPath, langs, type Lang } from "./lang";

const messages: Record<Lang, Messages> = { en, fr };

const make = (lang: Lang) => ({
  lang,
  t: messages[lang],
  catalog: catalogs[lang],
  /** Turns "/shop" into "/fr/shop". Every link inside the site goes through this. */
  path: (path: string) => langPath(lang, path),
});

export type I18n = ReturnType<typeof make>;

/**
 * Texts, catalogue and links in one language.
 * Server Components: `await getI18n()` from ./i18n-server. Client Components: `useI18n()` from ./i18n-client.
 */
export const i18n = Object.fromEntries(langs.map((l) => [l, make(l)])) as Record<Lang, I18n>;
