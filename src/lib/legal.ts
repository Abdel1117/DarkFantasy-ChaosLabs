import type { Text } from "./lang";

/**
 * Who runs the shop and where it is hosted. The privacy policy and the legal notice both read from here.
 *
 * Anything left as null is printed on the site as "To be completed".
 * Write a detail once if it reads the same in every language, or as { en: "30 days", fr: "30 jours" }.
 * Fill in every line before going live: French law requires them.
 */
export type Fact = string | Text | null;

/** Change this whenever the text of a legal page changes. */
export const updated = "2026-12-20";

export const publisher: Record<
  "name" | "legalForm" | "address" | "registration" | "vat" | "phone" | "director",
  Fact
> & { email: string | null } = {
  /** Company name, or first and last name for a sole trader. */
  name: null,
  /** For example "Sole trader (EI)", or "SAS with a share capital of €1,000". */
  legalForm: null,
  address: null,
  /** SIREN number, with the RCS city if the business is registered there. */
  registration: null,
  /** EU VAT number, or a line saying that VAT does not apply. */
  vat: null,
  email: null,
  phone: null,
  /** The person answerable for what the site publishes. Usually the owner. */
  director: null,
};

export const host: Record<"name" | "address" | "phone" | "logRetention" | "dataLocation", Fact> = {
  name: null,
  address: null,
  phone: null,
  /** How long the host keeps its access logs, for example { en: "30 days", fr: "30 jours" }. */
  logRetention: null,
  /** Country where the logs are stored. Outside the EU, also name the safeguard that covers the transfer. */
  dataLocation: null,
};
