# FOUR-G Home Stay & Komodo Tour

> A fast, multilingual, mobile-first website for a homestay and tour operator in Labuan Bajo (Flores, Indonesia). Every conversion goes straight to WhatsApp.

**Live site:** https://fourgkomodo.com

<!-- Add screenshots to docs/screenshots/ and uncomment:
![Home, desktop](docs/screenshots/home-desktop.webp)
![Home, mobile](docs/screenshots/home-mobile.webp)
-->

---

## Table of contents

1. [The brief](#the-brief)
2. [What I built](#what-i-built)
3. [Tech stack](#tech-stack)
4. [Design direction](#design-direction)
5. [Motion](#motion)
6. [Internationalization](#internationalization)
7. [WhatsApp conversion flow](#whatsapp-conversion-flow)
8. [SEO](#seo)
9. [Security](#security)
10. [Accessibility](#accessibility)
11. [Performance](#performance)
12. [Project structure](#project-structure)
13. [Getting started](#getting-started)
14. [Deployment](#deployment)
15. [Workflow](#workflow)
16. [Engineering notes](#engineering-notes)
17. [Status and credits](#status-and-credits)

---

## The brief

FOUR-G Home Stay & Komodo Tour is a small, family-run business in Labuan Bajo: a homestay plus boat and land tours around Komodo National Park, Flores and Lombok.

**What the client needed**

- A website that presents the homestay and the tours to international travellers.
- **Every conversion routed to WhatsApp**, because that is how the team sells.
- **Six languages**: English (base), Spanish, Portuguese, German, Indonesian and French.
- **Mobile first**: most visitors arrive from a phone, often on a slow connection.
- A premium look, closer to a design-award template than to a typical tourism site.

---

## What I built

A single-page, six-language site with these sections:

| Section          | What it does                                                                                                                  |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| **Hero**         | Headline, short loop video on desktop only, and a "Plan your trip" form that opens WhatsApp with the request already written. |
| **Trust strip**  | Key facts about the stay and its guest ratings.                                                                               |
| **Trips**        | Six trip cards with itinerary, prices, inclusions and notes in native `<details>` panels.                                     |
| **Stay**         | Three room cards built with typography only (no photos, by decision), each with an "ask about this room" WhatsApp link.       |
| **Destinations** | Scroll-snap carousel on mobile, asymmetric grid on desktop.                                                                   |
| **The route**    | A five-stop route whose dashed line draws itself as you scroll.                                                               |
| **How to book**  | Three simple steps.                                                                                                           |
| **FAQ**          | Accessible accordion using native `<details>`.                                                                                |
| **Contact**      | Address, map link and a WhatsApp call to action.                                                                              |
| **Footer**       | Navigation, licences and studio credit.                                                                                       |

Plus: a floating WhatsApp button, a custom 404 page, a skip link, JSON-LD structured data, a sitemap, robots rules, a web manifest and a generated social-sharing image.

---

## Tech stack

| Area            | Choice                                                              |
| --------------- | ------------------------------------------------------------------- |
| Framework       | **Next.js 16** (App Router, Turbopack, `cacheComponents`)           |
| UI              | **React**, **TypeScript**                                           |
| Styling         | **Tailwind CSS v4** with design tokens in `@theme`                  |
| i18n            | **next-intl** (locale-prefixed routes, server-side messages)        |
| Fonts           | Fraunces (display) and DM Sans (text) via `next/font`               |
| Images          | WebP, served with `next/image`                                      |
| Motion          | CSS only, plus a tiny `IntersectionObserver` (no animation library) |
| Quality         | ESLint, Lighthouse / PageSpeed Insights, Dependabot                 |
| Hosting         | **Vercel**; domain and DNS on Hostinger                             |
| Version control | Git and GitHub                                                      |

No GSAP, Framer Motion or smooth-scroll library: the effects are small enough for CSS, which keeps the JavaScript bundle low.

---

## Design direction

**Concept:** a travel notebook from Labuan Bajo, with warm paper, sand and sunset colours over deep sea green.

| Token    | Hex       | Use                    |
| -------- | --------- | ---------------------- |
| `deep`   | `#0F2F33` | Text and dark sections |
| `teal`   | `#1B7F79` | Details and large text |
| `orange` | `#F28C38` | Buttons and highlights |
| `sand`   | `#E9D8B4` | Alternating sections   |
| `paper`  | `#FBF7EE` | Main background        |

- **Typography:** a serif display face for headings and a clean sans for text, with a fluid scale built on `clamp()`.
- **Rhythm:** sections alternate between dark, sand and paper so no two similar backgrounds sit side by side.
- **Mobile is designed, not reduced:** 44 px minimum touch targets, a full-screen menu, no dependence on hover.
- **Hand-drawn sketches** (a dragon and a phinisi boat) sit behind the content as quiet decoration, blended with `mix-blend-multiply`.

---

## Motion

All motion is optional and respects `prefers-reduced-motion`.

- **Entrance on scroll:** sections fade and rise in with a short stagger. A small `IntersectionObserver` adds a class; the animation itself is CSS.
- **Hero opening:** the headline, text and form rise in sequence on load, with CSS only.
- **Route on scroll:** the dashed line and the stop markers are driven by **CSS scroll-driven animations** (`animation-timeline: view()`). Browsers without support show the route already fully drawn.
- **Micro-interactions:** on devices with a mouse, cards lift slightly and trip photos zoom slowly. On touch, buttons and accordions give press feedback instead.
- **Decorative sketches** drift slightly while their section passes through the viewport.

---

## Internationalization

- Six locales: `en` (default), `es`, `pt`, `de`, `id`, `fr`.
- Locale-prefixed routes (`/en`, `/pt`, ...) handled by **next-intl** with a `proxy.ts` file.
- Translations live in `messages/<locale>.json`, split by namespace (`Hero`, `Trips`, `Stay`, `Route`, ...). Only the small namespaces needed by client components are sent to the browser; everything else stays on the server.
- Trip details live in `messages/trips/<locale>.json` and are never shipped to the client bundle.
- Prices are formatted per locale.

> The translations have not been reviewed by native speakers.

---

## WhatsApp conversion flow

The "Plan your trip" form does **not** send data to a server. It builds a `wa.me` link and opens WhatsApp with the message ready:

- The message is **always in English** (the team answers in English and Indonesian) and ends with `(Sent from the website, language: XX)`.
- Inputs are **validated before use**: the trip must be one of a fixed list of keys, guests are clamped to 1-20, and the date must match `YYYY-MM-DD` (otherwise "flexible").
- The same helpers power the trip cards, the room cards, the floating button and the contact section.

No personal data is collected or stored by the site.

---

## SEO

- Unique `title` and `description`, canonical URL, Open Graph and Twitter Cards per locale.
- **hreflang** for all six languages plus `x-default`.
- **JSON-LD** (`LodgingBusiness` and `TravelAgency`), validated with 0 errors. Rating markup was deliberately left out to avoid unverifiable claims.
- `sitemap.xml`, `robots.txt` and a web manifest generated from code.
- A 1200 x 630 social-sharing image (about 115 KB), generated with a script.
- Single `<h1>`, semantic landmarks and descriptive `alt` text on every image.
- A custom 404 that keeps the user inside the site.
- The canonical domain is set with one environment variable (`SITE_URL`), so sitemap, hreflang and Open Graph URLs follow it.

---

## Security

Headers are set in `next.config.ts` and verified on the production domain:

| Header                       | Value                                                                 |
| ---------------------------- | --------------------------------------------------------------------- |
| `Strict-Transport-Security`  | `max-age=63072000; includeSubDomains`                                 |
| `Content-Security-Policy`    | Restrictive allow-list, `frame-ancestors 'none'`, `object-src 'none'` |
| `X-Content-Type-Options`     | `nosniff`                                                             |
| `X-Frame-Options`            | `DENY`                                                                |
| `Referrer-Policy`            | `strict-origin-when-cross-origin`                                     |
| `Permissions-Policy`         | Camera, microphone, geolocation, payment and others disabled          |
| `Cross-Origin-Opener-Policy` | `same-origin`                                                         |

Also:

- HTTP redirects to HTTPS, and `www` redirects to the apex domain.
- `X-Powered-By` is removed.
- No secrets in the repository; configuration comes from environment variables.
- Dependabot is enabled and dependencies are kept patched: `npm audit` reports **0 vulnerabilities** (production and development) after upgrading Next.js to 16.5.1 and applying non-breaking fixes. `npm audit fix --force` is deliberately avoided, because it can introduce breaking upgrades.

**Documented trade-off:** the CSP allows `'unsafe-inline'` for scripts and styles. A nonce-based policy would force every page to render dynamically and give up static rendering, so I chose static speed with an otherwise strict policy.

---

## Accessibility

- Skip-to-content link, visible focus styles and full keyboard navigation.
- The mobile menu **moves focus into the menu on open, traps Tab and Shift+Tab inside it, closes on Escape and returns focus to the menu button**.
- Colour contrast fixed after a Lighthouse audit (see the engineering notes).
- Form fields have visible, associated labels; native `<details>` is used for accordions.
- Touch targets are at least 44 px.
- Animations are disabled for users who prefer reduced motion.

---

## Performance

Measured with **PageSpeed Insights** (Lighthouse 13) on 20 October 2026. These are **lab results**; no real-user field data exists yet.

|                | Mobile (simulated slow 4G)   | Desktop                                    |
| -------------- | ---------------------------- | ------------------------------------------ |
| Performance    | 96-100 (varied between runs) | 99                                         |
| Accessibility  | 100 (after the contrast fix) | 97 before the fix, which also applies here |
| Best Practices | 100                          | 100                                        |
| SEO            | 100                          | 100                                        |
| LCP            | 1.7 s                        | 0.8 s                                      |
| CLS            | 0                            | 0                                          |
| TBT            | 40 ms                        | 10 ms                                      |
| Speed Index    | 2.2 s                        | 0.8 s                                      |

How it stays fast:

- Static rendering wherever possible; minimal client JavaScript (only the header, the trip form, the reveal observer and the floating button are client components).
- WebP images with explicit dimensions and responsive `sizes`; the hero image is prioritised.
- The hero video loads **only on desktop** (1024 px and up) and is a short, compressed loop (about 1.2 MB) with a poster image.
- Two font families, self-hosted through `next/font`.
- Long-lived cache headers for static assets.
- CSS instead of animation libraries.

---

## Project structure

Simplified view:

```text
.
├── messages/                    # Translations (en, es, pt, de, id, fr)
│   └── trips/                   # Trip details, server-only
├── public/
│   ├── images/                  # trips, places, hero, decor, brand (WebP/SVG)
│   └── videos/                  # Short hero loop + poster
├── scripts/
│   └── make-og.mjs              # Generates the social-sharing image
└── src/
    ├── app/
    │   ├── [locale]/            # Layout, page, 404, global CSS
    │   ├── sitemap.ts           # Generated sitemap
    │   ├── robots.ts            # Generated robots rules
    │   └── manifest.ts          # Web manifest
    ├── components/
    │   ├── layout/              # Header, Footer, FloatingWhatsApp, RevealOnScroll, Decor
    │   ├── sections/            # Hero, Trust, Trips, Stay, Destinations, Route, ...
    │   └── seo/                 # JSON-LD
    ├── data/                    # Trips, rooms, destinations, contact details
    ├── i18n/                    # Routing and request configuration
    ├── lib/                     # WhatsApp link builders, formatting, site constants
    └── proxy.ts                 # Locale routing
```

---

## Getting started

**Requirements:** a current Node.js LTS (check the Next.js documentation for the minimum supported version) and npm.

```bash
# Install dependencies
npm install

# Run the dev server on http://localhost:3000
npm run dev

# Lint and build for production
npm run lint
npm run build
npm run start
```

**Environment variables** (optional):

| Variable   | Purpose                                                                                                                                                                                                                                        |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `SITE_URL` | Canonical domain, for example `https://fourgkomodo.com` (no trailing slash). Used for canonical URLs, hreflang, sitemap, Open Graph and structured data. If missing, the project falls back to the Vercel production URL, then to `localhost`. |

> `npm run build` does **not** fail when a translation key is missing. After adding text, check the build output for `MISSING_MESSAGE`.

---

## Deployment

- **Hosting:** Vercel, deploying `main` to production. Every branch gets a preview URL.
- **Domain:** registered at Hostinger, with DNS records pointing the apex domain (A record) and `www` (CNAME) to Vercel. `www` redirects to the apex.
- **HTTPS:** certificate issued automatically, with HSTS enabled.
- **Configuration:** `SITE_URL` is set as a Vercel environment variable for the Production environment.

---

## Workflow

- One short-lived branch per task (`feat/...`, `fix/...`).
- Conventional commit prefixes (`feat`, `fix`, `chore`, `docs`).
- Merges into `main` with `--no-ff` to keep the history readable.
- Lint and a production build before every commit, and a file-count check on `git status` to catch forgotten files.

---

## Engineering notes

Real problems found along the way, and how they were solved:

- **Missing translations did not break the build.** A whole namespace was absent from one language and the build still passed. I added a standard check for `MISSING_MESSAGE` and a one-namespace-per-file count to every validation step.
- **Duplicate hreflang headers.** next-intl added its own alternate-link header, which conflicted with the one defined in metadata. Fixed by disabling `alternateLinks` in the routing config.
- **Scroll-driven animation vs. contrast.** Lighthouse flagged the route text, which started semi-transparent in the animation. Because the audit captures the page before scrolling, it saw faded text. The text now stays fully opaque and only moves; the markers carry the "lit up" effect.
- **Animation ranges that were too short.** The route markers were already "on" by the time they appeared, because I had used the `entry` range of a tiny element. Switching to `cover` with percentages tied the effect to the middle of the screen.
- **Hover effects fighting the entrance animation.** Cards already had a transform-based reveal. I used the independent `translate` property and extended the existing transition instead of adding a second one.
- **iPhone date field overflow.** On iOS Safari, `<input type="date">` has a large intrinsic width and pushed past its grid column, overlapping the next field. Fixed with `minmax(0, 1fr)` columns, `min-w-0`, a fixed height and `appearance-none`, then verified on a real device.
- **Mobile menu keyboard behaviour.** Added focus entry, a Tab trap, Escape handling and focus return, because Lighthouse cannot test them.
- **Advisories published after launch.** New security advisories appeared for the pinned Next.js version. I upgraded to the patched release, checked it with lint, a production build and a Vercel preview deployment, and only then merged to production.
- **Wrong environment variable value.** A stray piece of text pasted into `SITE_URL` produced an "Invalid URL" error during the Vercel build. The failed deployment never replaced the live site, which is the behaviour I wanted from the pipeline.

---

## Status and credits

- **Status:** live at https://fourgkomodo.com. Some client content (final prices for a few trips, real photos of the boat and cabin, verified guest reviews) is still pending, and some photos are illustrative, as stated in the site footer.
- **Design, development, SEO and deployment:** Yuri Loureiro, [Studio Saimiri](https://studiosaimiri.com/pt).
- **Client:** FOUR-G Home Stay & Komodo Tour, Labuan Bajo, Indonesia.

All photographs and business content belong to their respective owners and are used here for portfolio purposes.
