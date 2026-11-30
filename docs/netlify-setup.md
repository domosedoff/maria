# Netlify: пошагово

Конфиг уже в репозитории (`netlify.toml`): сборка `pnpm build`, публикация `dist`,
Node 24. Netlify прочитает его сам — вручную ничего вписывать не нужно.

## Шаг 1. Аккаунт

1. Откройте https://app.netlify.com/signup.
2. Проще всего войти через GitHub — тогда сразу будет доступ к репозиториям.

## Шаг 2. Импорт проекта

1. **Add new site** → **Import an existing project**.
2. **GitHub** → Authorize → выбрать `domosedoff/maria`.
3. Проверить, что подставилось:
   - Branch: `main`
   - Build command: `pnpm build`
   - Publish directory: `dist`
4. **Deploy site**.

Сборка занимает 1–3 минуты. Адрес будет вида `https://<случайное-имя>.netlify.app`.

## Шаг 3. Свой домен

1. **Site configuration** → **Domain management** → **Add a domain**.
2. Введите `maria.complexmedia.ru` → **Verify** → **Add domain**.
3. Netlify предложит CNAME. У вашего DNS-провайдера создайте запись:

   | Тип | Имя | Значение |
   |---|---|---|
   | CNAME | `maria` | `<имя-сайта>.netlify.app` |

4. Вернитесь в Netlify — статус сменится на **Netlify DNS / Active**,
   сертификат Let's Encrypt выпустится автоматически (5–30 минут).

## Шаг 4. Проверка

- `https://maria.complexmedia.ru/` — 200, замок в адресной строке.
- `/blog/`, `/blog/rubrika/telo/`, `/rss.xml`, `/admin/`.
- Проверить скорость: должна быть заметно лучше, чем на Cloudflare.

## Шаг 5. Админка (после проверки сайта)

Два варианта, выберем после того, как сайт заработает:

1. **Netlify Identity + Git Gateway** — Мария входит по email и паролю, GitHub ей не нужен.
   Включается в интерфейсе Netlify, в `public/admin/config.yml` нужно поменять backend
   на `git-gateway`.
2. **Свой OAuth-прокси на Netlify Functions** — чуть больше кода, зато не зависит от
   Git Gateway, который Netlify помечает как устаревающий.

## Лимиты бесплатного плана

- 100 ГБ трафика в месяц, 300 минут сборки.
- Коммерческое использование разрешено.
- Деплой из GitHub, откат к предыдущим версиям, HTTPS — входят.

## Если сборка упадёт

- **`astro: not found`** — проверьте, что Netlify определил пакетный менеджер pnpm
  (должен, по `pnpm-lock.yaml`). Иначе в настройках сборки укажите
  `pnpm install && pnpm build`.
- **Ошибка версии Node** — в `netlify.toml` поменять `NODE_VERSION` на `22` или `24`.
- **Пустая страница 404 на всех адресах** — неверный publish directory, должен быть `dist`.
