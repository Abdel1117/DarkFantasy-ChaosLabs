"use client";

import { useSyncExternalStore } from "react";

export type Choice = "accepted" | "refused";
type Answer = { choice: Choice; at: number };
type ConsentState = { ready: boolean; answer: Answer | null; reopened: boolean };

/**
 * The visitor's answer about audience measurement.
 *
 * Nothing on the site measures visits yet. When you add a tool, render it only if
 * `useConsent().answer?.choice === "accepted"`, name it in the banner and the privacy policy,
 * and raise the number in KEY: an answer given before the tool existed does not cover it.
 */
const KEY = "consent:v1";
/** The CNIL suggests keeping an answer for six months, then asking again. */
const MAX_AGE = 182 * 24 * 60 * 60 * 1000;

const SERVER: ConsentState = { ready: false, answer: null, reopened: false };
let state: ConsentState = SERVER;
const listeners = new Set<() => void>();

function readStorage(): Answer | null {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "null");
    if (!raw) return null;
    const known = raw.choice === "accepted" || raw.choice === "refused";
    const age = Date.now() - raw.at;
    if (known && age >= 0 && age < MAX_AGE) return { choice: raw.choice, at: raw.at };
    localStorage.removeItem(KEY);
  } catch {
    // Storage is blocked or holds something else: ask.
  }
  return null;
}

function set(next: Partial<ConsentState>) {
  state = { ...state, ...next };
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Answering in one tab answers in all of them. A null key means storage was cleared.
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY || e.key === null) set({ answer: readStorage(), reopened: false });
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function snapshot() {
  if (!state.ready) state = { ...state, ready: true, answer: readStorage() };
  return state;
}

export const useConsent = () => useSyncExternalStore(subscribe, snapshot, () => SERVER);

export const consent = {
  reopen: () => set({ reopened: true }),
  answer(choice: Choice) {
    const answer = { choice, at: Date.now() };
    try {
      localStorage.setItem(KEY, JSON.stringify(answer));
    } catch {
      // Private mode or full storage: the answer still holds for this visit.
    }
    set({ answer, reopened: false });
  },
};
