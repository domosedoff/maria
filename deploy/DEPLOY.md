# Выкладка на VPS (Traefik)

Сайт — отдельный контейнер `maria-site` (nginx) за существующим Traefik.
Сети, роутеры и контейнеры других проектов не меняются.

## Один раз, под root

```bash
# 1. Папка для статики, владелец — dsh (чтобы деплой шёл без root)
mkdir -p /var/www/maria
chown dsh:dsh /var/www/maria
chmod 755 /var/www/maria

# 2. Проект compose
mkdir -p /opt/maria-site
cp "/home/dsh/Сайт Мария/deploy/docker-compose.yml" /opt/maria-site/docker-compose.yml
cp "/home/dsh/Сайт Мария/deploy/nginx.conf" /opt/maria-site/nginx.conf
chmod +x "/home/dsh/Сайт Мария/tools/deploy-vps.sh"

# 3. Первая выкладка статики
rsync -a --delete "/home/dsh/Сайт Мария/dist/" /var/www/maria/

# 4. Запуск контейнера
cd /opt/maria-site && docker compose up -d
```

## DNS

| Тип | Имя | Значение | Проксирование |
|---|---|---|---|
| A | `maria` | `217.177.44.253` | DNS only (серое облако) |

Если зона `complexmedia.ru` обслуживается Cloudflare — запись обязательно **DNS only**,
иначе сертификат Let's Encrypt не выпустится, а трафик пойдёт через троттлящийся
Cloudflare.

## Проверка сразу после запуска

```bash
docker logs --tail 20 maria-site
curl -k -H 'Host: maria.complexmedia.ru' https://127.0.0.1/ -o /dev/null -w '%{http_code}\n'
```

Должно быть `200`. Сертификат Traefik выпустит после того, как DNS начнёт отдавать
этот IP (обычно 1–5 минут).

## Дальнейшие деплои

Из-под пользователя `dsh`, без root:

```bash
"/home/dsh/Сайт Мария/tools/deploy-vps.sh"
```

Скрипт собирает сайт и синхронизирует `dist` в `/var/www/maria`. Контейнер
перезапускать не нужно — nginx читает файлы с диска.

## Откат

```bash
cd /opt/maria-site && docker compose down
```

Конфиг лежит одним каталогом, других сервисов не касается.
