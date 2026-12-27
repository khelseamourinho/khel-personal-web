import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { assertEnv } from './scripts/check-env.mjs';

assertEnv();


export default defineConfig({
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
