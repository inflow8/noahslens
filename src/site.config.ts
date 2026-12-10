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
    'People, lifestyle and travel photography by Noah Ray. Boulder, Colorado, by way of Kauai. Available for commissions worldwide.',

  location: 'Boulder, Colorado',
  origin: 'Kauai',

  // Contact. Leave phone empty to hide it.
  email: 'noah@noahslens.com',
  phone: '',
  instagram: 'noahs.lens',

  // Scheduling embed on the Contact page. Paste a Cal.com or Calendly link, e.g.
  // 'https://cal.com/noahray/discovery' or 'https://calendly.com/noahray/discovery-call'.
  // Leave empty and the page offers email instead.
  bookingUrl: '',

  // Optional. Set to a URL to show one quiet line about INFLOW on the About page.
  inflowUrl: null as string | null,

  // The three houses, in nav order.
  genres: [
    { slug: 'people', title: 'People' },
    { slug: 'lifestyle', title: 'Lifestyle' },
    { slug: 'travel', title: 'Travel' },
  ] as const,

  // Words. Few of them.
  heroLine: 'Photographer. Boulder, Colorado, by way of Kauai.',
  statement: 'I photograph people the way light finds them.',
  statementSecond: 'Unhurried, close, true.',
  about: [
    'Fifteen years behind the camera. Portraits, campaigns, broadcast, and the places in between.',
    'Based in Boulder, Colorado. Raised on Kauai. At home anywhere there is good light.',
    'I work slowly on purpose. The best frames arrive when nobody is performing.',
  ],
  commissions: 'Available for commissions worldwide.',
  callTitle: 'Book a discovery call',
  callLine: 'Twenty minutes to talk through what you have in mind.',
};

export type GenreSlug = (typeof site.genres)[number]['slug'];
