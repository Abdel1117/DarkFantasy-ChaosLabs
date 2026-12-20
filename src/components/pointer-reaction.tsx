"use client";

import { useEffect } from "react";

/**
 * One listener for the whole site. When the pointer enters or leaves something marked
 * data-reacts, remember where, so the red spreads from that point and shrinks back to it.
 */
export function PointerReaction() {
  useEffect(() => {
    const mark = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.<HTMLElement>("[data-reacts]");
      if (!el) return;
      if (e.relatedTarget instanceof Node && el.contains(e.relatedTarget)) return;
      const box = el.getBoundingClientRect();
      el.style.setProperty("--x", `${e.clientX - box.left}px`);
      el.style.setProperty("--y", `${e.clientY - box.top}px`);
    };
    document.addEventListener("pointerover", mark, { passive: true });
    document.addEventListener("pointerout", mark, { passive: true });
    return () => {
      document.removeEventListener("pointerover", mark);
      document.removeEventListener("pointerout", mark);
    };
  }, []);
  return null;
}
