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
    'Born in Wailua, on the east side of Kauai, the youngest of five. I picked up a camera at fifteen, shooting at a ski resort, and never put it down. By eighteen it was the whole job.',
    'Seven years of commercial work followed: portraits, then campaigns, then film and live broadcast, from wake surf contests to boat launches. I learned to work fast under pressure. What I kept from it is the opposite. Patience.',
    'I read a room the way I read light. I notice where the energy moves and where it stalls, and I wait for the moment people stop performing. That is where the photograph is.',
    'Home is Kauai. I shoot on the island and travel for the right light, the right people, the right story.',
  ],
  commissions: 'Available for commissions on Kauai and worldwide.',
  callTitle: 'Book a discovery call',
  callLine: 'Thirty minutes, free, to talk through what you have in mind.',
  contactLede: 'Commissions, collaborations, prints. Start with a call or a note.',
};

export type GenreSlug = (typeof site.genres)[number]['slug'];
