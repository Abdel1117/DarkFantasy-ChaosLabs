"use client";

import { createContext, useContext, type ReactNode } from "react";
import { i18n } from "./i18n";
import { defaultLang, type Lang } from "./lang";

const LangContext = createContext<Lang>(defaultLang);

export function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <LangContext value={lang}>{children}</LangContext>;
}

/** The language of the page, with its texts. For Client Components only. */
export const useI18n = () => i18n[useContext(LangContext)];
