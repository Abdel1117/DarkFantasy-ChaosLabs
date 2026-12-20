"use client";

import Link from "next/link";
import { useEffect, useRef, type ReactNode } from "react";
import { consent, useConsent } from "@/lib/consent";

/**
 * Asks once about audience measurement, on every page, without blocking the page.
 * Refusing has to be exactly as easy as accepting, so both buttons always share one style.
 */
export function ConsentBanner() {
  const { ready, answer, reopened } = useConsent();
  const title = useRef<HTMLHeadingElement>(null);

  // Opened from a "Cookie settings" button: move there, then back to the button once answered.
  useEffect(() => {
    if (!reopened) return;
    const opener = document.activeElement;
    title.current?.focus({ preventScroll: true });
    return () => {
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, [reopened]);

  if (!ready || (answer && !reopened)) return null;

  return (
    <section
      aria-labelledby="consent-title"
      className="consent sticky bottom-0 z-header border-t border-line bg-litmus"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col gap-x-12 gap-y-4 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 id="consent-title" ref={title} tabIndex={-1} className="w-fit text-name">
            Cookies
          </h2>
          <p className="mt-1 max-w-[72ch] text-[0.9375rem]">
            The site only needs to save your bag in your browser. Measuring visits is optional and stays off unless
            you accept.{" "}
            {answer && <>Your current answer: {answer.choice}. </>}
            <Link href="/privacy#cookies" className="quiet-link">
              Read the details
            </Link>
          </p>
        </div>
        <div className="grid shrink-0 grid-cols-2 gap-3 lg:w-[20rem]">
          <button type="button" data-reacts className="strip" onClick={() => consent.answer("refused")}>
            Refuse
          </button>
          <button type="button" data-reacts className="strip" onClick={() => consent.answer("accepted")}>
            Accept
          </button>
        </div>
      </div>
    </section>
  );
}

export function CookieSettingsButton({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <button type="button" className={className} onClick={consent.reopen}>
      {children}
    </button>
  );
}
