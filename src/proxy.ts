import { NextResponse, type NextRequest } from "next/server";
import { defaultLang, isLang, LANG_COOKIE, langPath, type Lang } from "@/lib/lang";

/** The first language of the browser's list that the site speaks. */
function fromBrowser(header: string | null): Lang {
  const wanted = (header ?? "")
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().toLowerCase().split(";");
      const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
      return { lang: tag.split("-")[0], q: q ? Number(q.slice(2)) : 1 };
    })
    .filter((w) => w.q > 0)
    .sort((a, b) => b.q - a.q);
  return wanted.map((w) => w.lang).find(isLang) ?? defaultLang;
}

/** Addresses without a language, like /shop, go to the visitor's own: /en/shop or /fr/shop. */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (isLang(pathname.split("/")[1])) return;

  const picked = request.cookies.get(LANG_COOKIE)?.value;
  const lang = isLang(picked) ? picked : fromBrowser(request.headers.get("accept-language"));
  const url = request.nextUrl.clone();
  url.pathname = langPath(lang, pathname);
  const response = NextResponse.redirect(url);
  // The answer depends on the visitor, so shared caches must not reuse it for someone else.
  response.headers.set("Vary", "Accept-Language, Cookie");
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export const config = {
  // Pages only: not Next's own files, nor files such as images, robots.txt or sitemap.xml.
  matcher: "/((?!_next/|.*\\.\\w+$).*)",
};
