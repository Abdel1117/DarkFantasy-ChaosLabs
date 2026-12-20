"use client";

import { CaretDownIcon, CheckIcon } from "@phosphor-icons/react";
import { useId, useRef, useState } from "react";
import { bag } from "@/lib/bag";
import { onlyOption, type ObjectId } from "@/lib/catalog";
import { useI18n } from "@/lib/i18n-client";

export function ProductForm({ slug, objectId }: { slug: string; objectId: ObjectId }) {
  const { t, catalog } = useI18n();
  const object = catalog.getObject(objectId)!;
  const fixed = onlyOption(object);
  const [choice, setChoice] = useState<string | undefined>(fixed);
  const [missing, setMissing] = useState(false);
  const [added, setAdded] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const id = useId();
  const { label, groups, prompt } = object.option;
  const long = groups.length > 1;

  const choose = (v: string) => {
    setChoice(v || undefined);
    setMissing(false);
  };

  return (
    <form
      ref={form}
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        if (!choice) {
          setMissing(true);
          form.current?.querySelector<HTMLElement>("input, select")?.focus();
          return;
        }
        bag.add(slug, choice);
        setAdded(true);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setAdded(false), 1800);
      }}
    >
      {fixed ? (
        <p>
          <span className="font-semibold">{label}</span> <span className="text-ash">{fixed}</span>
        </p>
      ) : long ? (
        <div>
          <label htmlFor={id} className="font-semibold">
            {label}
          </label>
          <div className="relative mt-2.5">
            <select
              id={id}
              value={choice ?? ""}
              onChange={(e) => choose(e.target.value)}
              aria-invalid={missing}
              aria-describedby={missing ? `${id}-error` : undefined}
              className="h-13 w-full appearance-none border border-line bg-pit pl-4 pr-12 text-base transition-colors duration-150 hover:border-ash aria-invalid:border-react-ink"
            >
              <option value="" disabled>
                {t.product.choosePhone}
              </option>
              {groups.map((g) => (
                <optgroup key={g.label} label={g.label}>
                  {g.values.map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </optgroup>
              ))}
            </select>
            <CaretDownIcon
              size={18}
              aria-hidden="true"
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2"
            />
          </div>
        </div>
      ) : (
        <fieldset aria-describedby={missing ? `${id}-error` : undefined}>
          <legend className="font-semibold">{label}</legend>
          <div className="mt-2.5 grid grid-cols-5 gap-2">
            {groups[0].values.map((v) => (
              <label
                key={v}
                className={`relative isolate grid h-13 place-items-center border font-medium transition-[border-color,transform] duration-150 ease-out active:scale-[0.96] has-checked:border-react-edge has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-bone ${missing ? "border-react-ink" : "border-line hover:border-ash"}`}
              >
                <input
                  type="radio"
                  name={id}
                  value={v}
                  checked={choice === v}
                  onChange={() => choose(v)}
                  className="peer sr-only"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 bg-react transition-[clip-path] duration-200 ease-out [clip-path:inset(100%_0_0_0)] peer-checked:[clip-path:inset(0)] motion-reduce:transition-none"
                />
                {v}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <p id={`${id}-error`} role="alert" className="min-h-7 pt-1.5 text-[0.9375rem] font-medium text-react-ink">
        {missing && prompt}
      </p>

      <button type="submit" data-reacts data-reacted={added} className="strip mt-1 w-full text-lg">
        {added ? (
          <>
            <CheckIcon size={20} weight="bold" aria-hidden="true" /> {t.product.added}
          </>
        ) : (
          t.product.add
        )}
      </button>
    </form>
  );
}
