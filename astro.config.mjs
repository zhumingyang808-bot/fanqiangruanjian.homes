import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://fanqiangruanjian.homes',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      filter: (page) => !(/\/(search|404)\/?$/.test(page) || /\/go\/[^/]+\/?$/.test(page)),
    }),
  ],
});
