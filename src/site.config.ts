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
    'People, lifestyle and travel photography by Noah Ray. Based on Kauai, Hawaii, available for commissions worldwide.',

  location: 'Kauai, Hawaii',

  // Contact.
  email: 'noah@noahslens.com',
  instagram: 'noahs.lens',

  // The discovery-call calendar on the Contact page. A Cal.com or Calendly link.
  // Leave empty and the page offers email instead.
  bookingUrl: 'https://cal.com/noah-ray-aalhh2/30min',

  // Optional. Set to a URL to show one quiet line about INFLOW on the About page.
  inflowUrl: null as string | null,

  // The three houses, in nav order. Each gets one line under its title.
  genres: [
    { slug: 'people', title: 'People', line: 'Faces, held still for a moment.' },
    { slug: 'lifestyle', title: 'Lifestyle', line: 'Days as they were actually lived.' },
    { slug: 'travel', title: 'Travel', line: 'Places, and the light that was there.' },
  ] as const,

  // Words. Few of them.
  heroLine: 'Photographer on Kauai. Working worldwide.',
  statement: 'I photograph people the way light finds them.',
  statementSecond: 'Unhurried, close, true.',
  about: [
    'Behind a camera since fifteen. Portraits first, then campaigns, film, and live broadcast.',
    'Born in Wailua. Home is Kauai. I travel often, anywhere the light is worth the trip.',
    'I work slowly on purpose. The best frames arrive when nobody is performing.',
  ],
  commissions: 'Available for commissions on Kauai and worldwide.',
  invite: 'Working on something?',
  callTitle: 'Book a discovery call',
  callLine: 'Thirty minutes, free, to talk through what you have in mind.',
  contactLede: 'Commissions, collaborations, prints. Start with a call or a note.',
};

export type GenreSlug = (typeof site.genres)[number]['slug'];
