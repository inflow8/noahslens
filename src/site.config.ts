/**
 * Everything editable about the site lives here.
 * Photographs live in src/photos/<genre>/ and are picked up automatically.
 */
export const site = {
  name: 'Noah Ray',
  shortName: 'noahslens',
  url: 'https://noahslens.com',
  title: 'Noah Ray, photographer',
  description:
    'People, lifestyle and travel photography by Noah Ray. Boulder, Colorado, by way of Kauai. Available for commissions.',

  // Where you are, in your words. Shown on the home page and About.
  location: 'Boulder, Colorado',
  origin: 'Kauai',

  // Contact. Change these and the whole site follows.
  email: 'noah@noahslens.com',
  instagram: 'noahs.lens',

  // Optional. Set to a URL to show one quiet line about INFLOW on the About page. Leave null to hide.
  inflowUrl: null as string | null,

  // The three houses. Order here is the order in the nav.
  genres: [
    { slug: 'people', title: 'People' },
    { slug: 'lifestyle', title: 'Lifestyle' },
    { slug: 'travel', title: 'Travel' },
  ] as const,

  // About page. One sentence per line. Keep it short.
  about: [
    'I photograph people the way light finds them. Unhurried, close, true.',
    'Fifteen years behind the camera. Portraits, campaigns, broadcast, and the places in between.',
    'Based in Boulder, Colorado. Raised on Kauai. At home anywhere there is good light.',
  ],
  commissions: 'Available for commissions worldwide.',
};

export type GenreSlug = (typeof site.genres)[number]['slug'];
