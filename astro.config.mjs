// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
  site: 'https://blogs.dayrot.site',
  integrations: [mdx(), sitemap()],

  markdown: {
    shikiConfig: {
      // Dual themes; token colours are switched by [data-theme] in global.css.
      themes: { light: 'github-light', dark: 'github-dark' },
      defaultColor: false,
      wrap: false,
    },
  },

  adapter: cloudflare(),
});