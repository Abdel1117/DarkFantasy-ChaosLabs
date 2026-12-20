import type { ReactNode } from "react";
import { getI18n } from "@/lib/i18n-server";
import { locales } from "@/lib/lang";
import { updated, type Fact } from "@/lib/legal";

/** Shared frame for the text-only legal pages. */
export async function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  const { lang, t } = await getI18n();
  const date = new Intl.DateTimeFormat(locales[lang], { dateStyle: "long", timeZone: "UTC" });
  return (
    <div className="mx-auto max-w-[46rem] px-4 pt-10 sm:px-8 lg:pt-16">
      <h1 className="text-title">{title}</h1>
      <p className="mt-3 text-[0.9375rem] text-ash">
        {t.legal.updated} <time dateTime={updated}>{date.format(new Date(updated))}</time>
      </p>
      {children}
    </div>
  );
}

export function LegalSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="mt-12 space-y-4">
      <h2 id={id} className="text-name">
        {title}
      </h2>
      {children}
    </section>
  );
}

/** A detail from src/lib/legal.ts, or a visible reminder that it is still missing. */
export async function Known({ value }: { value: Fact }) {
  const { lang, t } = await getI18n();
  if (!value) return <span className="bg-litmus px-1.5">{t.legal.missing}</span>;
  return typeof value === "string" ? value : value[lang];
}

export function Email({ value }: { value: string | null }) {
  if (!value) return <Known value={value} />;
  return (
    <a href={`mailto:${value}`} className="quiet-link">
      {value}
    </a>
  );
}

export function Facts({ rows }: { rows: [label: string, value: ReactNode][] }) {
  return (
    <dl className="border-b border-line">
      {rows.map(([label, value]) => (
        <div key={label} className="gap-x-6 border-t border-line py-3 sm:grid sm:grid-cols-[13rem_1fr]">
          <dt className="text-ash">{label}</dt>
          <dd className="min-w-0 whitespace-pre-line wrap-break-word">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
