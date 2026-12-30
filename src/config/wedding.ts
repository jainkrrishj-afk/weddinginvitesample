/**
 * Everything a new client needs changed lives in this file:
 * names, monogram, dates, venues, events, story, images, colours, RSVP and studio credit.
 * All details below are fictional sample content.
 */
export type EventId = 'haldi' | 'mehendi' | 'wedding' | 'reception';

export interface WeddingEvent {
  id: EventId;
  number: string;
  name: string;
  line: string;
  date: string;
  day: string;
  time: string;
  venue: { name: string; address: string; /** Search text passed to Google Maps. */ mapQuery: string; illustrative: boolean };
  dress: { title: string; note: string; swatches: string[]; names: string };
}

export const wedding = {
  couple: {
    groom: { first: 'Aarav', full: 'Aarav Mehra' },
    bride: { first: 'Ananya', full: 'Ananya Kapoor' },
    monogram: ['A', 'A'] as [string, string],
  },
  /** Traditional opening line on the card. Set to '' to leave it out. */
  invocation: '॥ श्री गणेशाय नमः ॥',
  tagline: 'Two souls. One beautiful forever.',
  invitation: {
    families: 'Together with their families',
    ask: 'Invite you to celebrate their wedding',
    main: 'Aarav & Ananya request the pleasure of your company as they celebrate the beginning of their forever.',
    envelopePrompt: 'A celebration awaits. Open your invitation.',
  },
  dateLabel: 'February 14, 2027',
  dateRange: 'February 12–15, 2027',
  /** ISO time with offset. Drives the countdown. */
  weddingMoment: '2027-02-14T19:00:00+05:30',
  celebrationsEnd: '2027-02-16T02:00:00+05:30',
  location: { short: 'Jaipur, Rajasthan', full: 'Jaipur, Rajasthan, India' },

  story: {
    heading: 'The beginning of forever',
    lead: 'Some stories are written in the stars. Ours began with a simple hello, grew through countless conversations, and blossomed into a love we cannot wait to celebrate with the people who mean the most to us.',
    chapters: [
      { title: 'The hello', text: 'A winter evening in Jaipur, a friend’s rooftop, and one cup of chai between two people who had both arrived early. Aarav offered it to Ananya. She gave half of it back.' },
      { title: 'The conversations', text: 'They talked about old films, their grandmothers’ kitchens and whose city had the better kachori. One evening became every evening, and the argument about kachori is still open.' },
      { title: 'The yes', text: 'Three winters later, on the same rooftop, he poured one cup of chai and asked one question. She answered before he had finished asking.' },
    ],
    /** Put a file in public/ and name it here to replace the illustration with a photograph. */
    image: { src: 'art/miniature.webp', alt: 'Miniature-style painting of two lit palace balconies joined by a marigold garland under a full moon, above a lotus pond', caption: 'Two windows, one moon. Painted for Aarav and Ananya.' },
  },

  celebrationsHeading: 'Four days.\nA lifetime of memories.',
  events: [
    {
      id: 'haldi', number: '01', name: 'Haldi', line: 'A morning of turmeric, marigolds and very little dignity. Wear something you can laugh in.',
      date: 'February 12, 2027', day: 'Friday', time: '10:00 AM onwards',
      venue: { name: 'The Courtyard Gardens', address: 'Rambagh Palace, Jaipur', mapQuery: 'Rambagh Palace, Jaipur, Rajasthan', illustrative: false },
      dress: { title: 'Shades of Yellow', note: 'Light cottons that welcome a little turmeric.', swatches: ['#F6DD94', '#EFC04C', '#E09E22', '#C67A17'], names: 'Primrose, marigold, turmeric, amber' },
    },
    {
      id: 'mehendi', number: '02', name: 'Mehendi', line: 'Henna for every hand, songs for every aunt, and shade under the trees until the lamps are lit.',
      date: 'February 13, 2027', day: 'Saturday', time: '4:00 PM onwards',
      venue: { name: 'Sheesh Mahal Gardens', address: 'Jaipur', mapQuery: 'Jaipur, Rajasthan, India', illustrative: true },
      dress: { title: 'Shades of Green', note: 'Easy sleeves, so the henna can dry.', swatches: ['#C5C9A4', '#8FA070', '#4C7556', '#1F4A3C'], names: 'Pista, sage, leaf, emerald' },
    },
    {
      id: 'wedding', number: '03', name: 'The Wedding', line: 'The baraat arrives at dusk. The pheras begin once the fire is lit.',
      date: 'February 14, 2027', day: 'Sunday', time: '7:00 PM onwards',
      venue: { name: 'The Royal Mandap', address: 'City Palace, Jaipur', mapQuery: 'City Palace, Jaipur, Rajasthan', illustrative: false },
      dress: { title: 'Traditional Indian / Ethnic', note: 'Silks, zari and the family jewellery.', swatches: ['#D98A8C', '#A83B50', '#7A2440', '#B89556'], names: 'Rose, sindoor, maroon, old gold' },
    },
    {
      id: 'reception', number: '04', name: 'Reception', line: 'Dinner by candlelight, a few short speeches and a dance floor that stays open late.',
      date: 'February 15, 2027', day: 'Monday', time: '7:30 PM onwards',
      venue: { name: 'The Grand Ballroom', address: 'Jaipur', mapQuery: 'Jaipur, Rajasthan, India', illustrative: true },
      dress: { title: 'Black Tie / Indian Formal', note: 'Tuxedos, bandhgalas, gowns and evening saris.', swatches: ['#EAD9BE', '#D8A3A6', '#5A3A44', '#231A1E'], names: 'Champagne, dusty rose, wine, black' },
    },
  ] as WeddingEvent[],

  countdown: {
    heading: 'The countdown to forever',
    note: 'until the pheras begin, 7:00 PM IST on February 14, 2027',
    during: 'The celebrations have begun',
    after: 'And so forever began',
  },
  venue: {
    heading: 'Where our forever begins',
    intro: 'Four celebrations across the Pink City, all within Jaipur.',
    disclaimer: 'Sample details for demonstration. Rambagh Palace and City Palace are real Jaipur landmarks. The other venues are illustrative, so their links open Jaipur on Google Maps.',
  },
  dressHeading: 'Dress like it’s a fairytale',
  rsvp: {
    heading: 'We saved you a seat in our story',
    intro: 'Tell us which days you will be with us, and we will keep your place.',
    deadline: 'Kindly reply by January 20, 2027',
    maxGuests: 10,
    dietary: ['No preference', 'Vegetarian', 'Jain', 'Vegan', 'Gluten free'],
    /** 'demo' keeps replies in this browser only. See src/services/rsvp.ts to connect a database. */
    mode: 'demo' as 'demo' | 'live',
    endpoint: '',
  },
  closing: {
    heading: 'Your presence is the greatest gift.',
    text: 'We cannot wait to celebrate these beautiful moments with you.',
    signoff: 'With love,',
  },
  /** Studio watermark. Set show to false on the final paid version if required. */
  studio: { show: true, name: 'FiFO Marketing', /** Shown under the logo on phones. */ shortLabel: 'Marketing', logo: 'art/fifo.webp' },

  theme: {
    colors: {
      ivory: '#FFF9F0', cream: '#F5EBDD', rose: '#D8A3A6', blush: '#EBC8C9', maroon: '#641E35',
      gold: '#B89556', goldMuted: '#D6B77A', burgundy: '#421624', sage: '#A5A98B',
    },
  },
  seo: {
    title: 'Aarav & Ananya, Jaipur 2027',
    description: 'Aarav Mehra and Ananya Kapoor invite you to celebrate their wedding in Jaipur, February 12–15, 2027.',
    about: 'A royal Indian wedding invitation website for a sample couple. Guests open a wax-sealed maroon envelope, then scroll through a palace arch, a wedding procession, four events, a countdown, venues, dress code and an RSVP form. Painted in ivory, rose, maroon and antique gold in the manner of a Rajasthani miniature.',
  },
};
