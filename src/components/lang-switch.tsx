"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useI18n } from "@/lib/i18n-client";
import { LANG_COOKIE, langNames, langPath, langs, type Lang } from "@/lib/lang";

const SIX_MONTHS = 182 * 24 * 60 * 60;

/** Next time someone opens an address without a language, src/proxy.ts uses this one. */
function remember(lang: Lang) {
  const secure = location.protocol === "https:" ? "; secure" : "";
  document.cookie = `${LANG_COOKIE}=${lang}; path=/; max-age=${SIX_MONTHS}; samesite=lax${secure}`;
}

function Options({ path, query = "" }: { path: string; query?: string }) {
  const { lang, t } = useI18n();
  return (
    <ul aria-label={t.common.language} className="flex">
      {langs.map((l) => {
        const on = l === lang;
        return (
          <li key={l}>
            <Link
              href={langPath(l, path) + query}
              hrefLang={l}
              lang={l}
              scroll={false}
              onClick={() => remember(l)}
              aria-current={on ? "true" : undefined}
              className={`relative grid min-h-11 min-w-8 place-items-center text-[0.9375rem] font-medium transition-colors duration-150 sm:min-w-11 ${on ? "text-bone" : "text-ash hover:text-bone"}`}
            >
              <span aria-hidden="true">{l.toUpperCase()}</span>
              <span className="sr-only">{langNames[l]}</span>
              <span
                aria-hidden="true"
                className={`absolute inset-x-1.5 bottom-1.5 h-[3px] bg-react-edge sm:inset-x-3 ${on ? "" : "hidden"}`}
              />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** Same page, same filters, other language. */
export function LangSwitch() {
  const [, , ...path] = usePathname().split("/");
  const query = useSearchParams().toString();
  return <Options path={`/${path.join("/")}`} query={query && `?${query}`} />;
}

export function LangSwitchFallback() {
  return <Options path="/" />;
}
