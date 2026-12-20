# Blue Vitriol

Storefront for a dark fantasy and crazy science merch brand. Next.js 16, Tailwind 4.

```bash
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Change what the shop sells

Everything is in `src/lib/catalog.ts`: brand name, currency, prices, sizes, phone models, product names and
descriptions in both languages. **All of it is sample data.**

Each design needs these images:

| File | Size |
| --- | --- |
| `public/products/{design}-{object}.webp` | 1400 × 1400 (desk mats 2000 × 960) |
| `public/products/{design}-{object}-close.webp` | 1400 × 1400 |
| `public/plates/{design}.webp` and `{design}-thumb.webp` | original artwork, any shape |

`{object}` is `t-shirt`, `sweatshirt`, `phone-case` or `desk-mat`.

## Languages

The site is in English (`/en/...`) and French (`/fr/...`). An address without a language, like `/shop`, goes to the
one the visitor picked with the switch, or else to the one their browser asks for (`src/proxy.ts`).

| Text | Where |
| --- | --- |
| Products | `src/lib/catalog.ts` |
| Buttons, headings, messages | `src/messages/en.ts` and `src/messages/fr.ts` |
| Privacy policy, legal notice | `en.tsx` and `fr.tsx` in `src/app/[lang]/privacy` and `src/app/[lang]/legal` |

In a Server Component, `const { t, catalog, path } = await getI18n()`. In a Client Component, `useI18n()` returns the
same. Write links as `path("/shop")`, never `"/shop"`. To add a language, start with the list in `src/lib/lang.ts`:
the type check then shows what is missing.

## Before going live

- Connect payments in `src/components/checkout-summary.tsx`. Checkout only shows a summary today.
- Set `NEXT_PUBLIC_SITE_URL` to the shop's address. Share images, canonical links, `/sitemap.xml` and `/robots.txt`
  all use it, and point at `http://localhost:3000` without it.
- Turn on HTTPS-only (Strict-Transport-Security) at the host. The other security headers are in `next.config.ts`:
  if the checkout ever sends a form to a payment site, add that site to `form-action` there.
- Fill in `src/lib/legal.ts`. Missing details show as "To be completed" on the legal pages.
- Add shipping, returns, terms and a size guide.
- Replace the product images with photos of the real, printed products.

## Cookies

The banner in `src/components/consent-banner.tsx` asks about audience measurement on every page. Nothing measures
visits yet. Before adding a tool, read the note at the top of `src/lib/consent.ts`.

## The design rule

Acid turns blue litmus red. The site is blue, and red only appears on things that have been touched or chosen.
Colours and type are set at the top of `src/app/globals.css`.

## Artwork

The six engravings are public domain or CC0 scans from the Wellcome Collection and the Cleveland Museum of Art.
Sources are listed per design in `src/lib/catalog.ts`.
