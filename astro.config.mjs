import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://maria.complexmedia.ru',
  // dev-сервер слушаем на всех интерфейсах: VPS, доступ снаружи
  server: { host: true },
  vite: { server: { allowedHosts: true } },
  integrations: [sitemap({ filter: (page) => !page.includes('/admin') })],
  output: 'static',
  build: { inlineStylesheets: 'auto' },
  compressHTML: true,
});
