import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://quick-local-tools.pages.dev',
  output: 'static',
  integrations: [sitemap()],
  build: {
    format: 'directory',
  },
  vite: {
    optimizeDeps: {
      include: ['browser-image-compression'],
    },
  },
});
