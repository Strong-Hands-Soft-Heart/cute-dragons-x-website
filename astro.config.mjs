// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The address of the site. SITE_URL in Vercel wins over it.
const site = process.env.SITE_URL ?? 'https://cute-dragons-x.stronghandssoftheart.com';

export default defineConfig({
  site,
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'auto' },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  integrations: [sitemap({ filter: (page) => !page.endsWith('/404') })],
});
