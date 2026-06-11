# Mega × Vondera — Landing Page

Standalone Next.js project for the **Mega × Vondera** bilingual (Arabic / English) marketing landing page.

> Originally lived at `/[locale]/mega` inside the freelancer-vondera workspace. Extracted here as a single-purpose project so it can be handed off, hosted, and iterated on independently.

---

## Stack

- **Next.js 16** (App Router) — React Server Components, file‑based routing
- **React 19**
- **Tailwind CSS v4** (`@tailwindcss/postcss`) — design tokens defined in `app/globals.css`
- **next-intl** — locale routing only (no translation files needed; all strings are inlined in `components/mega/megaDict.ts`)
- **framer-motion / motion** — page entrance + scroll-triggered animations
- **lucide-react** — icon set
- **TypeScript** — strict mode

No backend, no auth, no API client. This is a pure marketing surface.

---

## Routes

| URL       | Renders                                  |
| --------- | ---------------------------------------- |
| `/ar`     | Arabic version (RTL, Cairo font) — default |
| `/en`     | English version (LTR, Inter font)        |
| `/`       | Redirects to `/ar` via `next-intl` middleware |

The default locale is **Arabic** (`ar`). Change it in [`i18n/routing.ts`](./i18n/routing.ts) if needed.

---

## Getting started

```bash
# 1. Install
npm install

# 2. Run dev server
npm run dev
# → open http://localhost:3000  (auto-redirects to /ar)

# 3. Production build
npm run build
npm run start
```

Requires **Node 20+**.

---

## Project layout

```
mega-landing/
├── app/
│   ├── layout.tsx              ← Root layout (fonts, <html>)
│   ├── globals.css             ← Tailwind v4 tokens + utilities (.glass, .editorial, .eyebrow, marquee)
│   └── [locale]/
│       ├── layout.tsx          ← NextIntlClientProvider + dir/lang
│       └── page.tsx            ← Composes all section components
├── components/
│   └── mega/
│       ├── megaDict.ts         ← All AR/EN copy lives here (single source of truth)
│       ├── MegaNav.tsx
│       ├── MegaScrollProgress.tsx
│       ├── MegaHero.tsx
│       ├── MegaPartnership.tsx
│       ├── MegaTrust.tsx
│       ├── MegaShowcase.tsx
│       ├── MegaFeatures.tsx
│       ├── MegaHowItWorks.tsx
│       ├── MegaReviews.tsx
│       ├── MegaFinalCTA.tsx
│       ├── MegaFooter.tsx
│       ├── MegaMobileCTA.tsx
│       └── Reveal.tsx          ← Scroll-into-view wrapper
├── i18n/
│   ├── routing.ts              ← Locales = ['ar', 'en'], defaultLocale = 'ar'
│   ├── navigation.ts           ← Locale-aware Link / useRouter / usePathname
│   └── request.ts              ← Loads messages JSON per request
├── messages/
│   ├── ar.json                 ← Empty — kept so next-intl can resolve
│   └── en.json                 ← Empty — kept so next-intl can resolve
├── public/
│   ├── logo.png                ← Vondera mark
│   ├── mega-logo.png           ← Mega mark
│   └── website/                ← Store screenshots used in the Showcase section
│       ├── soulfragrance.png
│       ├── luxegale.png
│       ├── goldenbearr.png
│       ├── wardeg.png
│       └── devrayeg.png
├── middleware.ts               ← next-intl locale middleware
├── next.config.ts              ← Wraps next-intl plugin + allows i.ytimg.com images
├── postcss.config.mjs          ← Tailwind v4 postcss
├── tsconfig.json
└── package.json
```

---

## Editing copy

All on-page strings (headlines, CTAs, reviews, footer links, etc.) are inlined in [`components/mega/megaDict.ts`](./components/mega/megaDict.ts) — one object per section, with `ar` and `en` keys side-by-side.

Components read it directly:

```ts
const locale = useLocale() as 'ar' | 'en';
const d = dict.hero[locale];
```

To change a headline, edit `megaDict.ts`. No JSON translation files to keep in sync.

The two empty `messages/*.json` files exist only so `next-intl`'s `getMessages()` doesn't throw — there are no actual translation keys.

---

## Design tokens

All colors, radii, shadows, and fonts live as CSS variables in [`app/globals.css`](./app/globals.css):

- **Surfaces** — `--background`, `--surface`, `--surface-2`
- **Text** — `--foreground`, `--foreground-muted`, `--foreground-subtle`
- **Brand** — `--primary` (Vondera purple), `--accent-warm`, `--accent-peach`, `--accent-amber`
- **Status** — `--success`, `--danger`, `--warning` (each with a `-soft` companion)
- **Radii** — `--radius-sm` through `--radius-xl`, plus `--radius-pill`
- **Shadows** — `--shadow-xs` through `--shadow-lg`, plus `--shadow-inset`

These are exposed as Tailwind utilities via the `@theme inline` block (e.g. `bg-background`, `text-foreground-muted`, `bg-primary-soft`, `rounded-[var(--radius-pill)]`).

Custom utility classes:
- `.glass` / `.glass-strong` — frosted nav/card surfaces
- `.editorial` — tighter letter-spacing for display headings
- `.eyebrow` — 11px uppercase label
- `.marquee-track-rtl` / `.marquee-track-ltr` — infinite logo scrolls
- `.no-scrollbar` — hides scrollbar on horizontal scrollers

---

## Replacing the demo video

The hero video uses a YouTube thumbnail (`https://i.ytimg.com/vi/<id>/maxresdefault.jpg`). To swap the video, edit the `videoId` constant in [`components/mega/MegaHero.tsx`](./components/mega/MegaHero.tsx). The `next.config.ts` already whitelists `i.ytimg.com` for `next/image`.

---

## Deploy

Vercel-ready, no env vars required:

```bash
vercel
```

Or any Node host that can run `next start` after `next build`. No database, no API keys.
