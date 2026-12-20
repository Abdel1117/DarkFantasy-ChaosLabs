"use client";

import { useSyncExternalStore } from "react";
import { getProduct } from "./catalog";

export type BagLine = { slug: string; option: string; qty: number };
type Removed = { line: BagLine; index: number };
type BagState = { lines: BagLine[]; open: boolean; removed: Removed | null };

const KEY = "bag:v1";
export const MAX_QTY = 10;

const EMPTY: BagState = { lines: [], open: false, removed: null };
let state: BagState = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function readStorage(): BagLine[] {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    if (!Array.isArray(raw)) return [];
    // Drop anything that is malformed or no longer in the catalogue.
    return raw.filter(
      (l): l is BagLine =>
        typeof l?.slug === "string" &&
        typeof l?.option === "string" &&
        Number.isInteger(l?.qty) &&
        l.qty > 0 &&
        l.qty <= MAX_QTY &&
        Boolean(getProduct(l.slug)),
    );
  } catch {
    return [];
  }
}

function set(next: Partial<BagState>) {
  state = { ...state, ...next };
  if (next.lines) {
    try {
      localStorage.setItem(KEY, JSON.stringify(state.lines));
    } catch {
      // Private mode or full storage: the bag still works for this visit.
    }
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      state = { ...state, lines: readStorage(), removed: null };
      listeners.forEach((l) => l());
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function snapshot() {
  if (!loaded) {
    loaded = true;
    state = { ...state, lines: readStorage() };
  }
  return state;
}

export const useBag = () => useSyncExternalStore(subscribe, snapshot, () => EMPTY);

const same = (a: BagLine, slug: string, option: string) => a.slug === slug && a.option === option;

export const bag = {
  open: () => set({ open: true }),
  close: () => set({ open: false, removed: null }),
  add(slug: string, option: string) {
    const lines = snapshot().lines;
    const found = lines.some((l) => same(l, slug, option));
    set({
      open: true,
      removed: null,
      lines: found
        ? lines.map((l) => (same(l, slug, option) ? { ...l, qty: Math.min(MAX_QTY, l.qty + 1) } : l))
        : [...lines, { slug, option, qty: 1 }],
    });
  },
  setQty(slug: string, option: string, qty: number) {
    if (qty < 1) return bag.remove(slug, option);
    set({
      lines: snapshot().lines.map((l) =>
        same(l, slug, option) ? { ...l, qty: Math.min(MAX_QTY, qty) } : l,
      ),
    });
  },
  remove(slug: string, option: string) {
    const lines = snapshot().lines;
    const index = lines.findIndex((l) => same(l, slug, option));
    if (index < 0) return;
    set({ lines: lines.filter((_, i) => i !== index), removed: { line: lines[index], index } });
  },
  undo() {
    const { removed, lines } = snapshot();
    if (!removed) return;
    const next = [...lines];
    next.splice(removed.index, 0, removed.line);
    set({ lines: next, removed: null });
  },
};

export const countItems = (lines: BagLine[]) => lines.reduce((n, l) => n + l.qty, 0);
export const subtotal = (lines: BagLine[]) =>
  lines.reduce((n, l) => n + l.qty * (getProduct(l.slug)?.object.price ?? 0), 0);
