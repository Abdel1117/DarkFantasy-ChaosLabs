import type { ReactNode } from "react";
import { updated, type Fact } from "@/lib/legal";

/** Shared frame for the text-only legal pages. */
export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mx-auto max-w-[46rem] px-4 pt-10 sm:px-8 lg:pt-16">
      <h1 className="text-title">{title}</h1>
      <p className="mt-3 text-[0.9375rem] text-ash">
        Last updated <time dateTime={updated.iso}>{updated.label}</time>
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
export function Known({ value }: { value: Fact }) {
  return value ?? <span className="bg-litmus px-1.5">To be completed</span>;
}

export function Email({ value }: { value: Fact }) {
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
