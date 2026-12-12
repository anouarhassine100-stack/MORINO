# MORINO — website

Brand showcase and store-discovery site for MORINO (Marrakech): Home, Men,
Women, Our World, Our Stores (+ 404).

## Stack

- **Astro** (static output). The only dependency. No client framework.
- Plain CSS with design tokens (`src/styles/tokens.css`), component-scoped styles.
- A small vanilla TypeScript motion layer (`src/scripts/main.ts`): header states,
  mobile menu, scroll reveals, parallax, lookbook rail, hover previews.
- Page transitions use native cross-document View Transitions (progressive
  enhancement; browsers without support simply navigate normally).
- Images are optimized at build time (responsive WebP + JPG fallback).

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs static site to dist/
npm run preview   # serve the production build
SITE_URL=https://www.your-domain.com npm run build   # enables canonical + absolute OG URLs
```

Deploy `dist/` to any static host (Netlify, Vercel, Cloudflare Pages, S3…).

## Structure

```
src/
  config/site.ts        ← brand info, stores, Instagram, nav (edit here)
  data/images.ts        ← image registry: file, alt text, placeholder flag
  assets/images/        ← men/ women/ details/ interiors/ morocco/ (+ CREDITS.md)
  components/           ← Header, Footer, Media, Button, SplitHeading, StoreCard,
                          StoreBanner, StoreDetail, InstagramSection, HoverList,
                          Marquee, NextChapter, ScrollText, Pending, Icon
  layouts/BaseLayout.astro  ← SEO/OG meta, JSON-LD, fonts, header/footer
  pages/                ← index, men, women, our-world, our-stores, 404
  styles/               ← tokens.css, global.css
public/                 ← favicon, og/morino.jpg, robots.txt
design/stitch/          ← original Google Stitch reference exports
```

## Before launch: information to verify

Nothing below was invented; each item renders as a visible
**"To be confirmed"** tag until it is filled in `src/config/site.ts`:

- [x] Neighbourhoods: Massira 1 and Sidi Abbad (both boutiques carry Men & Women)
- [ ] Full street addresses (`stores[].address`; the neighbourhood is shown until then)
- [x] Opening hours: 09:00 – 23:00 (shown as "Daily": confirm whether any day differs)
- [ ] Phone numbers and e-mails (`stores[].phone`, `stores[].email`, `site.email`)
- [x] Instagram Men: @morino.man
- [ ] Instagram Women handle (`instagram.women.handle`)
- [ ] Google Maps links: replace the search URLs with each store's official
      Maps share link and set `mapsVerified: true`
- [ ] Domain: build with `SITE_URL` set

## Before launch: photography

**All current images are placeholders** (Unsplash License, toned to the MORINO
palette). They are not MORINO products, campaigns or boutiques, and each
carries a small "Placeholder image" tag. See `src/assets/images/CREDITS.md`
to swap in official photos, then set `site.showPlaceholderBadges = false`.
Also regenerate `public/og/morino.jpg` (1200×630) from official imagery.
