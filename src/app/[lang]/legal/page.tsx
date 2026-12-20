import type { Metadata } from "next";
import { alternates, getI18n } from "@/lib/i18n-server";
import type { Text } from "@/lib/lang";
import { LegalNoticeEn } from "./en";
import { LegalNoticeFr } from "./fr";

const description: Text = {
  en: "Who publishes Blue Vitriol, who hosts it, and who owns what you see on it.",
  fr: "Qui édite Blue Vitriol, qui l’héberge et à qui appartient ce que vous y voyez.",
};

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getI18n();
  return {
    title: t.footer.notice,
    description: description[lang],
    alternates: alternates(lang, "/legal"),
  };
}

const bodies = { en: LegalNoticeEn, fr: LegalNoticeFr };

/** Change the text in en.tsx and fr.tsx together, then the date in src/lib/legal.ts. */
export default async function LegalNoticePage() {
  const Body = bodies[(await getI18n()).lang];
  return <Body />;
}
