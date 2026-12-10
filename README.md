# noahslens.com

Photography by Noah Ray. Astro, static, deployed on Vercel.

## Adding photographs

1. Export JPGs at about 2400px on the long edge, sRGB, quality 85 or so. Larger is fine; the build makes every size it needs.
2. Drop them into `src/photos/people/`, `src/photos/lifestyle/`, or `src/photos/travel/`.
3. Name them to order and group them: `01-winter.jpg`, `02-winter.jpg`, `03-tropics.jpg`. The number orders; the word after it is the theme, for your own sorting. Nothing is shown as a caption.
4. To hang two upright photographs side by side, give them the same number with `a` and `b`: `04a-tropics.jpg` and `04b-tropics.jpg`.
5. Push. Vercel builds and publishes.

Optional overrides in `src/photos/photos.json`, keyed by `genre/filename`:

```json
{
  "travel/05-playa.jpg": { "hero": true, "alt": "A lone figure on a dry lakebed under a pale sky." },
  "people/01-winter.jpg": { "door": true }
}
```

- `hero` marks the home page image (choose a landscape).
- `door` marks the image that stands for its genre on the home page.
- `alt` is the description for screen readers. Add one for every image you can.
- `hide` removes a file from the site without deleting it.

Name, location, email, Instagram, the booking link for the Contact page, and all the words live in `src/site.config.ts`. Paste a Cal.com or Calendly link into `bookingUrl` and the calendar appears on the Contact page.

The About page shows `src/assets/portrait.jpg` when that file exists. Replace it to change the portrait; delete it to hide it.

## Develop

```bash
npm install
npm run dev
```

`npm run build` writes the site to `dist/`.

## Design

See `docs/PLAN.md`.
