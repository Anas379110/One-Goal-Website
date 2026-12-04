import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

const onVercel = !!process.env.VERCEL;

export default defineConfig({
  site: onVercel ? undefined : 'https://anas379110.github.io',
  base: onVercel ? '/' : '/One-Goal-Website',
  integrations: [tailwind()],
  output: 'static',
});
