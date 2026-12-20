import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getI18n } from "@/lib/i18n-server";

/** Next checks that pages open instantly. This one never opens, so there is nothing to check. */
export const instant = false;

export const generateStaticParams = () => [{ rest: ["404"] }];

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getI18n()).t.notFound.title };
}

/** Catches every address that matches nothing else, so the 404 page speaks the visitor's language. */
export default function Unmatched() {
  notFound();
}
