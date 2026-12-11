# noahslens.com — Plan

## Decision: separate sites, not one "Noah" site

- **noahslens.com** — photography house. People, lifestyle, travel. Commissions.
- **INFLOW** (own domain) — Business Feng Shui. A $30K buyer should land in a consultancy, not a photographer's portfolio.
- **Shinobi** — anonymous by design. Cannot share a domain with your name.
- A personal hub (noahray.com) can come later, as a thin page that points to the houses. Build it only when there is something to point at.

Rationale: subtraction before addition. Each house keeps one audience, one voice, one visual identity. One line on the About page is enough to connect the houses.

## Brief

Minimal, dark, Japanese, warm, refined, devotional, expert. Few words. Mostly color work.

## Concept: the tokonoma

In a Japanese home, the tokonoma is the alcove where one object is displayed at a time, with space around it. That is the site. One image, then space, then the next. No grid of thumbnails, no cards, no captions competing with the work. The one ambient element, on the Contact page only, is bamboo moving behind a paper screen: light, not ink.

## Tokens

| Token | Value | Role |
|---|---|---|
| ink | `#171311` | background, black lacquer |
| ink-2 | `#211C18` | raised surfaces (lightbox chrome) |
| ink-3 | `#2E2721` | hairlines |
| paper | `#E9E1D5` | primary text, unbleached kinari |
| paper-2 | `#A3978A` | secondary text |

Type: **Futura**, served as Jost, its open revival, in one variable file. Light for the big words, book for reading, tracked open for the interface.

Scale (px): 12, 14, 17, 22, 28, 40, 56, 80. Text left-aligned. Line length under 70 characters.

## Layout

```
Home
┌──────────────────────────────────────────┐
│ Noah Ray                 People Lifestyle Travel About │
│                                          │
│   ┌──────────────────────────────┐       │
│   │                              │       │
│   │       hero photograph        │       │
│   │                              │        │
│   └──────────────────────────────┘       │
│                                          │
│   People          Lifestyle      Travel  │   <- three doors, one image each
│   ┌─────┐        ┌────────┐     ┌─────┐  │
│   └─────┘        └────────┘     └─────┘  │
│                                          │
│   Photographer. Boulder, by way of Kauai.│
│   Available for commissions.             │
│   hello@noahslens.com   Instagram        │
└──────────────────────────────────────────┘

Gallery (/people, /lifestyle, /travel)
┌──────────────────────────────────────────┐
│ People                                   │
│                                          │
│   ┌────────────────┐                     │
│   │                │                     │
│   └────────────────┘                     │
│   Kauai, 2024                            │
│                                          │
│                  ┌──────────┐            │
│                  │          │            │
│                  │          │            │
│                  └──────────┘            │
│                  Boulder, 2025           │
│                                          │
│   ┌─────────────────────────┐            │
│   └─────────────────────────┘            │
└──────────────────────────────────────────┘
```

Images alternate left and right of the column. Tall images are capped at 86vh. Wide images cap at 1200px. Click opens a full-screen viewer: arrow keys, swipe, escape.

## Motion

One orchestrated moment on load: the hero develops in, then the mark, then one line. On scroll, the hero sinks under the page and each photograph rises into its frame (CSS scroll-driven animations, no JavaScript). Lenis smooths the wheel on desktop. Page changes morph the door image into the gallery's first frame (view transitions). The viewer cross-fades. All motion off under `prefers-reduced-motion`.

## Stack

- Astro 7, static output. Images optimized at build with sharp (AVIF/WebP, responsive widths, LQIP). Zero client JS except the viewer.
- Vercel, team "inflow8's projects", project `noahslens`, linked to GitHub `inflow8/noahslens`, production branch `main`.

## Adding photographs

Drop JPGs into `src/photos/people/`, `src/photos/lifestyle/`, `src/photos/travel/`.

- Files sort by name. Prefix with numbers to order: `01-kauai.jpg`, `02-boulder.jpg`.
- Filename is `NN-theme.jpg`: the number orders, the theme groups like with like (winter, tropics, desert). One photograph at a time, centered.
- No captions. Alt text, hero and door images live in `src/photos/photos.json`.
- Contact page: email, phone, Instagram, and a discovery-call calendar (Cal.com or Calendly) from `site.bookingUrl`.
- Edit name, location, email, Instagram, and the About text in `src/site.config.ts`.

## Not in V1

Prints shop, blog, CMS. Kaizen later.
