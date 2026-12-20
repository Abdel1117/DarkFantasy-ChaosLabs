/**
 * Who runs the shop and where it is hosted. The privacy policy and the legal notice both read from here.
 *
 * Anything left as null is printed on the site as "To be completed".
 * Fill in every line before going live: French law requires them.
 */
export type Fact = string | null;

/** Change this whenever the text of a legal page changes. */
export const updated = { iso: "2026-12-20", label: "20 December 2026" };

export const publisher: Record<"name" | "address" | "email", Fact> = {
  /** Company name, or first and last name for a sole trader. */
  name: null,
  address: null,
  email: null,
};

export const host: Record<"logRetention" | "dataLocation", Fact> = {
  /** How long the host keeps its access logs, for example "30 days". */
  logRetention: null,
  /** Country where the logs are stored. Outside the EU, also name the safeguard that covers the transfer. */
  dataLocation: null,
};
