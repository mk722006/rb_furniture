import type { OpeningHours } from '../lib/hours';

export const site = {
  name: 'RB Furniture',
  title: 'RB Furniture – Premium Custom Furniture, Jamshedpur',
  description:
    'RB Furniture – Premium custom-made furniture in Jamshedpur. Beds, Sofas, Wardrobes, Dining Tables & more. Direct from maker. Get price on WhatsApp.',
  locale: 'en_IN',

  phone: '+918340496083',
  phoneDisplay: '+91 83404 96083',
  whatsappNumber: '918340496083',

  instagram: { handle: 'rb_furniture5188', url: 'https://instagram.com/rb_furniture5188' },
  youtube: 'https://youtube.com/@RBFurniture5188',
  mapsUrl: 'https://share.google/4OA13vVXuBPVBwkNj',

  /** TODO(owner): Google Maps → Share → "Embed a map" → paste the src URL here. null hides the map. */
  mapEmbedUrl: null as string | null,

  address: {
    /** TODO(owner): street address. Shown on the site and in search data only once set. */
    street: null as string | null,
    locality: 'Jamshedpur',
    region: 'Jharkhand',
    /** TODO(owner): confirm PIN code. */
    postalCode: null as string | null,
    country: 'IN',
  },

  timeZone: 'Asia/Kolkata',
  /** TODO(owner): confirm hours. 0 = Sunday … 6 = Saturday. */
  hours: [
    { label: 'Monday – Saturday', days: [1, 2, 3, 4, 5, 6], opens: '09:00', closes: '20:00' },
    { label: 'Sunday', days: [0], opens: '10:00', closes: '17:00' },
  ] satisfies OpeningHours[],

  /** TODO(owner): confirm these figures before launch (carried over from the original site). */
  stats: [
    { value: '500+', label: 'Happy Homes' },
    { value: '10+', label: 'Years Experience' },
    { value: '100%', label: 'Custom Made' },
    { value: '5★', label: 'Customer Rating' },
  ],

  videos: [
    { id: 'C6RbcsynZTI', title: 'RB Furniture workshop video 1' },
    { id: 'EggxunsTOk4', title: 'RB Furniture workshop video 2' },
  ],

  /** Optional: add real Instagram posts { image, url, alt } to show a grid. */
  instagramPosts: [] as { image: string; url: string; alt: string }[],

  ogImage:
    'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&h=630&q=80&fm=jpg&fit=crop',
};

export const nav = [
  { href: '/#categories', label: 'Collections' },
  { href: '/#gallery', label: 'Designs' },
  { href: '/#youtube', label: 'Videos' },
  { href: '/#about', label: 'About' },
  { href: '/#location', label: 'Visit Us' },
  { href: '/#contact', label: 'Contact' },
];
