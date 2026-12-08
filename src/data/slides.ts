import type { ImageMetadata } from 'astro';
import { photo } from '../lib/images';
import { DEFAULT_MESSAGE } from '../lib/whatsapp';

export type Slide = {
  label: string;
  eyebrow: string;
  title: string; // may contain <em> and <br />
  text: string;
  cta: string;
  message: string;
  secondary: { label: string; href: string };
  image: ImageMetadata;
  alt: string;
};

export const slides: Slide[] = [
  {
    label: 'Bedroom',
    eyebrow: 'Handcrafted in Jamshedpur, Jharkhand',
    title: 'Premium Custom<br /><em>Furniture</em> for Your Home',
    text: 'Beautifully crafted, locally made. Every piece built to fit your space, style & budget.',
    cta: 'Get Price on WhatsApp',
    message: DEFAULT_MESSAGE,
    secondary: { label: 'View Our Work', href: '#gallery' },
    image: photo('hero-bedroom'),
    alt: 'Minimalist modern bedroom with soft natural light',
  },
  {
    label: 'Living',
    eyebrow: 'Sofas & Living',
    title: 'Living rooms,<br /><em>made to measure</em>',
    text: 'L-shape sofas, classic 3-seaters and wall TV units — custom colour, fabric and size on order.',
    cta: 'Ask About Sofas',
    message: "Hi, I'm interested in Sofas & Sofa Sets. Please share details and pricing.",
    secondary: { label: 'See Living Designs', href: '#gallery' },
    image: photo('sofa-living'),
    alt: 'Sofa set in a bright living room',
  },
  {
    label: 'Kitchen',
    eyebrow: 'Kitchens & Wardrobes',
    title: 'Storage built for<br /><em>every wall</em>',
    text: "Modular kitchens and wardrobes made to your room's exact dimensions, in the laminate and hardware you choose.",
    cta: 'Ask About Kitchens',
    message: "Hi, I'm interested in a Modular Kitchen. Please share details and pricing.",
    secondary: { label: 'Browse Collections', href: '#categories' },
    image: photo('hero-kitchen'),
    alt: 'Kitchen with white cabinets and wooden details',
  },
  {
    label: 'Made to Measure',
    eyebrow: 'Tailored for You',
    title: 'Your <em>vision,</em><br />our craft',
    text: "Share your measurements or an inspiration photo — we'll design, build, deliver and install it.",
    cta: 'Start Your Custom Order',
    message: "Hi, I'd like to discuss a custom furniture order. Please help me get started.",
    secondary: { label: 'How Ordering Works', href: '#order' },
    image: photo('hero-custom'),
    alt: 'Sunlit room with wooden dining furniture',
  },
];
