import { site } from '../data/site';

export const waLink = (message: string) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const DEFAULT_MESSAGE = "Hi, I'm interested in your furniture. Please share details.";
export const waDefault = waLink(DEFAULT_MESSAGE);

export const productMessage = (name: string) =>
  `Hi, I'm interested in the ${name}. Please share details and price.`;

export const categoryMessage = (name: string) =>
  `Hi, I'm interested in ${name}. Please share details and pricing.`;
