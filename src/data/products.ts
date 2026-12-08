import type { ImageMetadata } from 'astro';
import { photo } from '../lib/images';

export const groups = [
  { key: 'bedroom', label: 'Bedroom' },
  { key: 'living', label: 'Living' },
  { key: 'kitchen-dining', label: 'Kitchen & Dining' },
  { key: 'study-office', label: 'Study & Office' },
] as const;

export type GroupKey = (typeof groups)[number]['key'];

export type Product = {
  name: string;
  group: GroupKey;
  desc: string;
  image: ImageMetadata;
  alt: string;
  badge?: 'Bestseller' | 'Popular' | 'New';
};

export const products: Product[] = [
  {
    name: 'King Size Bed with Box Storage',
    group: 'bedroom',
    badge: 'Bestseller',
    desc: 'Solid teak wood with hydraulic lift storage. Available in Queen & King size.',
    image: photo('bed-king'),
    alt: 'King size bed with wooden headboard',
  },
  {
    name: 'L-Shape Sofa Set (5 Seater)',
    group: 'living',
    badge: 'Popular',
    desc: 'Premium foam cushions, fabric or leatherette. Custom colour & size on order.',
    image: photo('sofa-l-shape'),
    alt: 'Modern grey L-shape sofa set',
  },
  {
    name: '6-Seater Dining Table Set',
    group: 'kitchen-dining',
    desc: 'Solid sheesham wood table with padded chairs. Lacquer or PU finish.',
    image: photo('dining'),
    alt: 'Six-seater wooden dining table with cushioned chairs',
  },
  {
    name: '3-Door Wardrobe',
    group: 'bedroom',
    desc: 'Floor-to-ceiling mirror panel wardrobe. Anti-dust laminate, any custom size.',
    image: photo('wardrobe'),
    alt: 'Three-door wardrobe with mirror panel',
  },
  {
    name: 'Home Office Workstation',
    group: 'study-office',
    badge: 'New',
    desc: 'Ergonomic L-shape desk with overhead shelves & cable management tray.',
    image: photo('workstation'),
    alt: 'Home office desk with shelves',
  },
  {
    name: 'Wall TV Unit with LED Panel',
    group: 'living',
    desc: 'Floating modular TV unit with LED backlight groove. Matte or gloss finish.',
    image: photo('tv-unit'),
    alt: 'Wall TV panel with backlit groove',
  },
  {
    name: 'Modular Kitchen Set',
    group: 'kitchen-dining',
    badge: 'Bestseller',
    desc: 'Full modular kitchen — base units, wall cabinets, shutters & countertop.',
    image: photo('kitchen-modular'),
    alt: 'Modular kitchen with overhead cabinets',
  },
  {
    name: 'Kids Study Table with Shelf',
    group: 'study-office',
    badge: 'Popular',
    desc: 'Compact study unit with overhead bookshelf and drawer storage. For school kids.',
    image: photo('kids-study'),
    alt: 'Kids study table with bookshelf and drawer',
  },
  {
    name: 'Single Cot with Drawer Storage',
    group: 'bedroom',
    desc: 'Space-saving single bed with under-bed storage drawer. Perfect for small rooms.',
    image: photo('single-cot'),
    alt: 'Single bed with storage drawer',
  },
  {
    name: 'Dressing Table with Mirror',
    group: 'bedroom',
    badge: 'New',
    desc: 'Solid wood dressing table with large mirror, 3 drawers and trinket tray.',
    image: photo('dressing-table'),
    alt: 'Dressing table with large mirror',
  },
  {
    name: '3-Seater Classic Sofa',
    group: 'living',
    desc: 'High-density foam seating with fabric or velvet finish. Solid wood frame.',
    image: photo('sofa-classic'),
    alt: 'Classic three-seater sofa',
  },
  {
    name: 'Wooden Bookshelf Display Unit',
    group: 'living',
    desc: '5-tier open bookshelf with back panel accent. Natural wood or painted finish.',
    image: photo('bookshelf'),
    alt: 'Five-tier wooden bookshelf',
  },
];
