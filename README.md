# noahslens.com

Photography by Noah Ray. Astro, static, deployed on Vercel.

## Adding photographs

1. Export JPGs at about 2400px on the long edge, sRGB, quality 85 or so. Larger is fine; the build makes every size it needs.
2. Drop them into `src/photos/people/`, `src/photos/lifestyle/`, or `src/photos/travel/`.
3. Name them to order and caption them: `01-kauai-north-shore-2024.jpg` shows as "Kauai north shore, 2024". The number orders, the trailing year becomes the year.
4. Delete the `*-placeholder.jpg` files once real work is in.
5. Push. Vercel builds and publishes.

Optional overrides in `src/photos/photos.json`, keyed by `genre/filename`:

```json
{
  "people/03-angela-2025.jpg": { "hero": true, "caption": "Angela, 2025", "alt": "Angela laughing in late light." },
  "travel/01-kyoto-2024.jpg": { "door": true }
}
```

- `hero` marks the home page image (choose a landscape).
- `door` marks the image that stands for its genre on the home page.
- `hide` removes a file from the site without deleting it.

Name, location, email, Instagram, and the About text live in `src/site.config.ts`.

## Develop

```bash
npm install
npm run dev
```

`npm run build` writes the site to `dist/`.

## Design

See `docs/PLAN.md`.
