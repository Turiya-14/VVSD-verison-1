# vivahsandesh.com

The Vivah Sandesh brand site: "The Digital Wedding Suite". Built from the
[4-phase development plan](https://claude.ai/artifact/EY7y9TTjBRi4Mi4bK2ogcG), with plans, prices and services
from the Vivah Sandesh creative deck. The site is in English only, at `/`. Every page ends in a WhatsApp chat.

## Run it

```powershell
npm install
copy .env.example .env.local   # optional: analytics ID, site URL
npm run dev                    # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `npm run build` / `npm start` | Production build (every page is prerendered) and server |
| `npm run typecheck` | Route types + TypeScript |
| `npm run lint` | ESLint |
| `npm run check:todo` | Lists launch blockers: TODO markers and missing business details |
| `npm run placeholders` | Regenerates the sample template posters and `og.jpg` |
| `npm run brand` | Rebuilds the favicon, Apple icon, `public/logo.png` and the transparent header mark from `assets/brand/logo-source.webp` |

## Stack

Next.js 16 (App Router, Cache Components), TypeScript, Tailwind CSS 4, next-intl 4, deployed on Vercel.
This Next.js version differs from older docs: read `node_modules/next/dist/docs/` before changing routing or caching.

- **Home page order.** Product first, pricing last: hero (an animated WhatsApp chat shows the whole guest
  journey), the problem with printed cards, the suite (WhatsApp dispatch, microsite, AI voice calls, live RSVP
  dashboard, video), an invite per ritual, smart features, the guest's journey, printed cards vs Vivah Sandesh,
  live demos and the design gallery, who we serve, 4-step onboarding, FAQ, then the three plans.
  The animated pieces are in `src/components/home/` and are CSS only.
- **Plans and prices.** `src/lib/site.ts`: Essential (up to 200 guests, price not set yet, so the site says
  "Ask us for the price"), Premium ₹6,999 per event, Royal Suite ₹12,999 per event, and the ₹35,000 wedding
  content creation package. What each plan includes is in `messages/en.json` under `plans`. Each design in
  `content/templates/` names the plan it comes with (`"plan"`).
- **Language.** English only. next-intl stays in place with one locale (`src/i18n/routing.ts`), so the
  earlier Marathi and Hindi translations, kept in `archive/messages/`, can come back by adding the locale and
  moving its file into `messages/`. They predate the revamp and would need the new home, plans and pricing copy.
  Invites themselves are still offered in English, Hindi, Marathi and more; that is product copy, not site language.
- **Copy.** All text is in `messages/en.json`.
- **Templates.** One JSON file per design in `content/templates/`. The gallery's filters (tradition, style,
  function, language) read these files and keep the choice in the URL, e.g. `/invites?tradition=marathi`.
  Set `previewVideo` (a 3 to 5 second MP4) and the card plays it on hover or when in view.
- **Business details.** `src/lib/site.ts`. Anything `null` shows as a dashed `TODO:` marker on the page and is left
  out of structured data, so nothing made up can ship.
- **WhatsApp.** `WhatsAppButton` builds a `wa.me` link with a pre-filled message naming the page, design and plan,
  and fires `whatsapp_click` (plus `plan_select` on plan buttons).
- **Analytics.** GA4 loads only when `NEXT_PUBLIC_GA_ID` is set. Events: `whatsapp_click`, `pricing_view`,
  `plan_select`, `demo_open`, `video_play`, `voice_play`; `quiz_complete` is reserved.
- **SEO.** Per-page titles and descriptions, canonical links, Open Graph image (`/og.jpg`), `sitemap.xml`,
  `robots.txt`, LocalBusiness JSON-LD on Home and Contact, Product JSON-LD on design pages that have a price.
- **Motion.** CSS only: the hero chat, floating petals, fanned cards, a word band and design marquee, fade-up on
  scroll. All of it is switched off for "reduce motion".

## Demos and other pages

Demo invites at `/demo/<style>` for five styles (`src/components/demo/`, data in `content/demo-wedding.json`),
design pages at `/invites/<slug>` with "Show my names" and "Make it mine", `/dashboard-demo` (sample data in
`content/dashboard-demo.json`), `/cinematic-videos`, `/about`, `/faq`, `/real-weddings`.

## Before launch

Run `npm run check:todo`. Still needed:

- [ ] Office address, GSTIN, Google Maps embed link in `src/lib/site.ts` (WhatsApp/phone +91 94211 92788 and vivahsandesh.official@gmail.com are set)
- [ ] The Essential plan's price (`plans` in `src/lib/site.ts`), and add-on prices if they should be shown
- [ ] Logo as SVG, if you have one (the site uses the PNG from `assets/brand/`)
- [ ] Real template previews: replace `public/templates/*.webp` (the current ones are labelled "Sample preview"),
      and check the names, traditions and plans in `content/templates/`
- [ ] Demo couple's names (`content/demo-wedding.json`); voice recordings, showreel and style videos (`content/media.json`)
- [ ] Founder story and team photos (About); Google reviews link
- [ ] Couples' written permission and quotes before setting `published: true` in `content/real-weddings/*.mdx`
      (Zishan & Mahin also needs a check that showing the niru.pk-style design is fine)
- [ ] Privacy, Terms and Refund drafts reviewed by a lawyer. The privacy policy proposes deleting guest data
      90 days after the last function: confirm that period, then remove the draft marker in `src/components/LegalPage.tsx`
- [ ] `NEXT_PUBLIC_GA_ID`, then check `whatsapp_click` and `pricing_view` arrive in GA4
- [ ] Move the domain from Lovable to Vercel and set `NEXT_PUBLIC_SITE_URL`
- [ ] Run PageSpeed Insights (mobile) on the deployed Home and Invites pages; the target is 90+

Left out on purpose: statistics we can't back up (the deck's "10,000+ weddings", "500+ planners" and "99.8%
delivery" stay off until there are numbers behind them), the deck's placeholder phone number, the fake upload box
and a full-screen loader.
