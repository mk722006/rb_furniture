# RB Furniture — Website

Static website for RB Furniture, Jamshedpur. Built with Astro and hosted on Cloudflare Pages.
No backend: all enquiries go to WhatsApp.

## Before launch — owner checklist

All business facts live in `src/data/site.ts`. Search for `TODO(owner)`.

- [ ] `address.street` and `address.postalCode` (hidden until filled)
- [ ] `mapEmbedUrl` — Google Maps → your listing → Share → Embed a map → copy the `src` URL
- [ ] Confirm opening hours
- [ ] Confirm the stats (500+ homes, 10+ years, 5★)
- [ ] Replace stock photos with real photos (see "Images" below)
- [ ] Set `SITE_URL` once you have the domain
- [ ] Optional: add real Instagram posts to `instagramPosts`

## Local development

Requirements: Node 22.12 or newer (see `.nvmrc`) and pnpm (`corepack enable`).

```bash
pnpm install          # first run creates pnpm-lock.yaml — commit it
pnpm dev              # http://localhost:4321
pnpm build            # type-check + production build into dist/
pnpm preview          # serve dist/ locally
pnpm lint             # ESLint (incl. accessibility rules) + Prettier
pnpm exec playwright install --with-deps   # once
pnpm test             # Playwright: desktop, tablet, mobile; slider, menu, links, axe
pnpm lhci             # Lighthouse CI against dist/ (reports in .lighthouseci/)
```

## Editing content

| What                                        | File                                         |
| ------------------------------------------- | -------------------------------------------- |
| Phone, links, hours, address, stats, videos | `src/data/site.ts`                           |
| Hero slides (text, buttons, images)         | `src/data/slides.ts`                         |
| Collections                                 | `src/data/categories.ts`                     |
| Products and filter groups                  | `src/data/products.ts`                       |
| Slide duration                              | `INTERVAL` in `src/components/Hero.astro`    |
| Colours, fonts, spacing                     | tokens at the top of `src/styles/global.css` |

## Images

Remote images are downloaded at build time and converted to AVIF/WebP at several sizes.
To use your own photos, put them in `src/assets/`, then import them in the data file:

```ts
import kingBed from '../assets/king-bed.jpg';
// …
image: kingBed,
```

Update the type of the `image` field to `string | ImageMetadata` (from `astro`) and remove
`inferSize` where local images are used. Recommended: at least 2000px wide for hero photos,
1200px for product photos, and a descriptive alt text for each.

## Deployment (Cloudflare Pages)

1. **Git**: create a GitHub repository, then
   `git init && git add . && git commit -m "Initial site" && git branch -M main`,
   `git remote add origin <repo-url> && git push -u origin main`.
2. **Create the project**: Cloudflare dashboard → Workers & Pages → Create → Pages →
   Connect to Git → choose the repository.
3. **Build settings**: framework preset Astro; build command `pnpm build`;
   output directory `dist`. Environment variable `SITE_URL=https://your-domain`.
   The Node version is read from `.nvmrc`.
4. **Deploy**: every push to `main` deploys to production. Other branches and pull
   requests get preview URLs automatically.
5. **Custom domain**: project → Custom domains → Set up a domain.
   - If the domain's DNS is on Cloudflare, records are created for you.
   - Otherwise add a `CNAME` for `www` pointing to `<project>.pages.dev`. Apex domains
     (no `www`) need the domain's nameservers moved to Cloudflare.
6. **HTTPS**: certificates are issued automatically. In SSL/TLS settings, turn on
   "Always Use HTTPS".
7. **GitHub Actions**: set a repository variable `SITE_URL` so CI builds use the real domain.

### Verify after each deployment

- Homepage loads over HTTPS on the custom domain; `www` and apex both work.
- `/robots.txt` and `/sitemap-index.xml` load and use the real domain.
- Response headers from `public/_headers` are present (browser dev tools → Network).
- Hero slider, mobile menu, gallery filters and video play work on a phone.
- Run PageSpeed Insights on the live URL and note the scores.
- Submit the sitemap in Google Search Console; link the site from your Google Business Profile.

### Rollback

Cloudflare dashboard → the project → Deployments → pick the last good deployment →
"Rollback to this deployment". Then fix the problem with a new commit
(`git revert <sha>` is safest).

## Maintenance

- Monthly: `pnpm outdated`; update with `pnpm up --latest`, then `pnpm build && pnpm test`.
- Keep product data and photos current; remove discontinued designs.
- If a third-party embed is added, add its domain to the Content-Security-Policy in
  `public/_headers`.

## Future enhancements

- FAQ section (delivery time, warranty, payment, service area) with FAQ structured data.
- Real Google reviews section linking to your profile.
- "Recent projects" with real before-and-after photos.
- Hindi or bilingual version.
- Cookie-free analytics (Cloudflare Web Analytics) to track WhatsApp clicks.
