# Cloudflare: пошагово

Что понадобится: аккаунт Cloudflare (бесплатный), доступ к DNS `complexmedia.ru`,
репозиторий [github.com/domosedoff/maria](https://github.com/domosedoff/maria).

## Шаг 1. Аккаунт

1. Откройте https://dash.cloudflare.com/sign-up и зарегистрируйтесь (или войдите).
2. Подтвердите почту.

## Шаг 2. Подключить GitHub

1. В левом меню: **Workers & Pages** → кнопка **Create**.
2. Вкладка **Pages** → **Connect to Git**.
3. Нажмите **Connect GitHub**, авторизуйте Cloudflare в GitHub.
4. Разрешите доступ к репозиторию `domosedoff/maria` (можно только к нему).
5. Выберите репозиторий → **Begin setup**.

## Шаг 3. Настройки сборки

| Поле | Значение |
|---|---|
| Project name | `maria-site` |
| Production branch | `main` |
| Framework preset | **Astro** |
| Build command | `pnpm build` |
| Build output directory | `dist` |

Дополнительно: **Environment variables** → Add variable:

- `NODE_VERSION` = `22.23.4`

Нажмите **Save and Deploy**. Первая сборка идёт 1–3 минуты.

Если сборка зелёная — сайт уже доступен по адресу `https://maria-site.pages.dev`.

## Шаг 4. Подключить свой поддомен

1. В проекте Pages: **Custom domains** → **Set up a custom domain**.
2. Введите `maria.complexmedia.ru` → **Continue**.
3. Cloudflare покажет запись, которую надо создать у DNS-провайдера.

## Шаг 5. Запись в DNS

Зайдите в панель, где управляется домен `complexmedia.ru` (регистратор или хостинг),
и создайте запись:

| Тип | Имя | Значение | TTL |
|---|---|---|---|
| CNAME | `maria` | `maria-site.pages.dev` | Auto / 300 |

Если домен уже обслуживается Cloudflare — запись можно добавить там же, в **DNS → Records**.

## Шаг 6. Проверка

1. Вернитесь в Pages → Custom domains: статус должен смениться на **Active**
   (обычно 5–30 минут, сертификат выпускается автоматически).
2. Откройте `https://maria.complexmedia.ru` — сайт должен открыться с замком.
3. Проверьте `https://maria.complexmedia.ru/blog/` и `https://maria.complexmedia.ru/rss.xml`.

## Что дальше происходит само

После подключения GitHub каждый коммит в `main` пересобирает сайт. Это же нужно для
админки: Мария сохраняет статью в Decap → создаётся коммит → Cloudflare пересобирает
страницу.

## Если что-то пошло не так

- **Сборка падает на `pnpm: command not found`** — в настройках проекта указать
  пакетный менеджер pnpm или добавить `NODE_VERSION` заново.
- **Custom domain долго в статусе Verifying** — проверьте, что CNAME именно `maria`
  и именно на `maria-site.pages.dev`, без лишней точки в конце значения.
- **Сайт открывается, но без стилей** — почти всегда неверный output directory
  (должен быть `dist`).
- **Домен на Cloudflare, а поддомен не добавляется** — снимите Zone Hold,
  если он включён (DNS → Settings).
