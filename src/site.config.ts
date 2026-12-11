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
    { slug: 'people', title: 'People', line: 'Portraits.' },
    { slug: 'lifestyle', title: 'Lifestyle', line: 'Everyday life.' },
    { slug: 'travel', title: 'Travel', line: 'Places.' },
  ] as const,

  // Words. Plain ones.
  heroLine: 'Photographer. Kauai, Hawaii.',
  about: [
    'I am a photographer based on Kauai, Hawaii. I photograph people, lifestyle, and travel.',
    'I started at fifteen, shooting at a ski resort, and went full time at eighteen. From 2018 to 2025 I ran a commercial photo and video production company, working on portraits, ad campaigns, video, and live broadcasts for brands and events.',
    'I live on Kauai and travel for work.',
  ],
  commissions: 'Available for commissions on Kauai and worldwide.',
  callTitle: 'Book a discovery call',
  callLine: 'A free 30-minute call to talk about your project.',
  contactLede: 'Commissions, collaborations, and prints.',
};

export type GenreSlug = (typeof site.genres)[number]['slug'];
