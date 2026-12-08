import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Set SITE_URL in your hosting dashboard / CI once the domain is final.
const site = process.env.SITE_URL ?? 'https://rbfurniture.pages.dev';

export default defineConfig({
  site,
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
  image: {
    // Remote images are downloaded and optimised (AVIF/WebP + srcset) at build time.
    domains: ['images.unsplash.com', 'plus.unsplash.com', 'images.pexels.com'],
  },
  build: { inlineStylesheets: 'auto' },
});
