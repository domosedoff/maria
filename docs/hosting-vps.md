# Хостинг: почему не этот сервер и что делать

## Что показала проверка

- Сайт на `workers.dev` отвечает за 0,07–0,42 с из 6 стран (проверено check-host.net).
  Сервер Cloudflare и сам сайт быстрые.
- С этого VPS (`217.177.44.253`, Хельсинки) страница грузится ~0,5 с, 11 запросов, 342 КБ.
- Но из России Cloudflare с июня 2025 года **троттлится провайдерами** — часто пускают
  только первые ~16 КБ ответа. Поэтому у владельца «очень долго»: страница стартует,
  а ассеты висят.

## Почему нельзя просто поднять сайт на этом VPS

1. Мы внутри контейнера без root: `sudo` заблокирован флагом `no new privileges`.
2. Порты 80 и 443 уже заняты процессом вне нашего контейнера (отвечает 308 → 404,
   похоже на Caddy/Go). Перехватить их без root нельзя.
3. Входящие соединения на другие порты закрыты: TCP-проверка с 6 внешних узлов на
   4321 и 8088 — таймаут. То есть даже свой порт снаружи не откроется.

Вывод: размещение здесь возможно только через владельца сервера (root или панель).

## Вариант A — Netlify (рекомендую)

Почему: бесплатно, коммерческое использование разрешено, деплой из GitHub, домен через
CNAME, и главное — встроенный Netlify Identity + Git Gateway, благодаря которому Decap
логинится по email/паролю без отдельного OAuth-воркера и без GitHub-аккаунта у Марии.

Шаги:
1. app.netlify.com → Add new site → Import an existing project → GitHub → `domosedoff/maria`.
2. Build command `pnpm build`, publish directory `dist`.
3. Domain management → Add custom domain → `maria.complexmedia.ru` → у DNS-провайдера
   `CNAME maria → <site>.netlify.app`.
4. Identity → Enable Identity → Invite users → пригласить Марию.
5. Identity → Services → Enable Git Gateway.
6. В `public/admin/config.yml` заменить `backend` на:
   ```yaml
   backend:
     name: git-gateway
     branch: main
   ```

## Вариант B — этот VPS, если есть root или панель

Нужно от владельца сервера:

```nginx
server {
  listen 443 ssl;
  http2 on;
  server_name maria.complexmedia.ru;

  root /home/dsh/Сайт Мария/dist;
  index index.html;

  location /_astro/ { expires 1y; add_header Cache-Control "public, immutable"; }
  location /images/ { expires 30d; }
  location /    { try_files $uri $uri/ =404; }
}
```

Плюс сертификат: `certbot --nginx -d maria.complexmedia.ru`
и DNS-запись `maria A 217.177.44.253`.

Деплой после сборки: `rsync -a --delete dist/ /var/www/maria/`.

Минусы: нет CDN, бэкапов и защиты от падений; администратор нужен для TLS и обновлений.

## Вариант C — оставить Cloudflare

Годится, если аудитория не в России. Для московской практики — нет: у части провайдеров
сайт будет открываться десятками секунд или не полностью.
