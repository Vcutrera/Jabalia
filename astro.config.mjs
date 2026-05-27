import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://jabalia.com.ar',
  integrations: [
    tailwind({ applyBaseStyles: false }),
  ],
  compressHTML: true,
});
