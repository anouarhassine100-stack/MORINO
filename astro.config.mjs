// @ts-check
import { defineConfig } from 'astro/config';

// Set SITE_URL (e.g. https://www.yourdomain.com) at build time to enable
// canonical URLs and absolute Open Graph URLs. Left unset until the domain is confirmed.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  trailingSlash: 'ignore',
  // 'class' lets page styles reach classes passed into child components
  scopedStyleStrategy: 'class',
  build: { format: 'directory' },
  image: {
    responsiveStyles: false,
  },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
