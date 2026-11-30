import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://maria.complexmedia.ru',
  output: 'static',
  build: { inlineStylesheets: 'auto' },
  compressHTML: true,
});
