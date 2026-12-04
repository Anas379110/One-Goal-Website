import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://anas379110.github.io',
  base: '/One-Goal-Website',
  integrations: [tailwind()],
  output: 'static',
});
