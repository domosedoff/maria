# Деплой на maria.complexmedia.ru

## Что важно знать

Cloudflare Pages отдаёт поддомен по обычной CNAME-записи — **переносить весь домен
complexmedia.ru в Cloudflare не нужно** и DNS остальных сервисов не затрагивается
([документация](https://developers.cloudflare.com/pages/configuration/custom-domains/)).

## Вариант A — быстрый (30 минут, без GitHub)

1. В Cloudflare: My Profile → API Tokens → Create Token → шаблон **Edit Cloudflare Workers**
   (или свой: `Account → Cloudflare Pages: Edit`). Нужны также Account ID.
2. Я деплою из терминала:
   ```
   CLOUDFLARE_API_TOKEN=... pnpm dlx wrangler pages deploy dist --project-name maria-site
   ```
3. Получаем адрес `https://maria-site.pages.dev` — уже можно показывать Марии.
4. В Pages → Custom domains → Set up a domain → `maria.complexmedia.ru`.
5. У регистратора/DNS-провайдера добавить запись:
   ```
   maria  CNAME  maria-site.pages.dev
   ```
6. Через 5–30 минут сертификат выпустится, сайт откроется по адресу.

## Вариант B — правильный (автодеплой из GitHub)

1. Создать репозиторий `maria-site` на GitHub (владелец — аккаунт Марии или ваш).
2. Запушить код: `git remote add origin git@github.com:<user>/maria-site.git && git push -u origin main`.
3. Cloudflare Pages → Create project → Connect to Git → выбрать репозиторий.
4. Настройки сборки:
   - Framework preset: **Astro**
   - Build command: `pnpm build`
   - Output directory: `dist`
   - Переменная окружения: `ASTRO_TELEMETRY_DISABLED=1`
5. Custom domain + CNAME — как в варианте A.
6. Дальше каждый коммит (в том числе из админки Decap) пересобирает сайт сам.

## Что понадобится от владельца

- Доступ к Cloudflare (аккаунт или API-токен) — либо сделать шаги 1–4 самому.
- Доступ к DNS `complexmedia.ru` — одна CNAME-запись.
- GitHub-аккаунт для варианта B и для Decap.

## Проверка после деплоя

- `https://maria.complexmedia.ru/` отдаёт 200, сертификат валиден.
- `/privacy` и `/404` открываются.
- В Яндекс.Вебмастере добавить домен и карту сайта (позже, когда будет блог и sitemap).
