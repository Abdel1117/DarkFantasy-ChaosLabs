import type { Metadata } from "next";
import { alternates, getI18n } from "@/lib/i18n-server";
import type { Text } from "@/lib/lang";
import { PrivacyEn } from "./en";
import { PrivacyFr } from "./fr";

const description: Text = {
  en: "What Blue Vitriol keeps on your device, what our host records, and how to use your rights.",
  fr: "Ce que Blue Vitriol garde sur votre appareil, ce que notre hébergeur enregistre et comment exercer vos droits.",
};

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getI18n();
  return {
    title: t.footer.privacy,
    description: description[lang],
    alternates: alternates(lang, "/privacy"),
  };
}

const bodies = { en: PrivacyEn, fr: PrivacyFr };

/** Change the text in en.tsx and fr.tsx together, then the date in src/lib/legal.ts. */
export default async function PrivacyPage() {
  const Body = bodies[(await getI18n()).lang];
  return <Body />;
}
