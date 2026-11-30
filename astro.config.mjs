import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://maria.complexmedia.ru',
  // dev-сервер слушаем на всех интерфейсах: VPS, доступ снаружи
  server: { host: true },
  vite: { server: { allowedHosts: true } },
  output: 'static',
  build: { inlineStylesheets: 'auto' },
  compressHTML: true,
});
