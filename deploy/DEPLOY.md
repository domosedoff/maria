# Выкладка на VPS (Traefik)

Сайт — отдельный контейнер `maria-site` (nginx) за существующим Traefik.
Сети, роутеры и контейнеры других проектов не меняются.

## Кто под каким пользователем

| Действие | Пользователь | Почему |
|---|---|---|
| создать `/var/www/maria` и отдать её `dsh` | root, один раз | нужна запись вне домашней папки |
| `docker compose up -d` | root | Docker API доступен только root; так же запущены ваши остальные сервисы |
| сборка и выкладка файлов | `dsh` | права на каталог есть, root не нужен |
| процесс nginx | uid 101 внутри контейнера | запущен непривилегированным |

Файлы сайта принадлежат `dsh` и выкладываются с правами `644/755` — nginx их читает,
но изменить не может. Контейнер работает с read-only файловой системой, без capabilities
и с `no-new-privileges`.

## Один раз, под root

```bash
# 1. Папка для статики, владелец — dsh
mkdir -p /var/www/maria
chown dsh:dsh /var/www/maria
chmod 755 /var/www/maria

# 2. Проект compose
mkdir -p /opt/maria-site
cp "/home/dsh/Сайт Мария/deploy/docker-compose.yml" /opt/maria-site/docker-compose.yml
cp "/home/dsh/Сайт Мария/deploy/nginx.conf" /opt/maria-site/nginx.conf

# nginx в контейнере работает от uid 101 — конфиг должен быть читаемым
chmod 644 /opt/maria-site/nginx.conf /opt/maria-site/docker-compose.yml

# 3. Первая выкладка статики.
# ВАЖНО: после rsync под root вернуть владельца, иначе dsh не сможет обновлять файлы
rsync -a --delete --chmod=D755,F644 "/home/dsh/Сайт Мария/dist/" /var/www/maria/
chown -R dsh:dsh /var/www/maria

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

## Проверка

```bash
docker logs --tail 20 maria-site
curl -k -H 'Host: maria.complexmedia.ru' https://127.0.0.1/ -o /dev/null -w '%{http_code}\n'
```

Ожидаем `200`.

## Обновление конфига nginx

```bash
cp "/home/dsh/Сайт Мария/deploy/nginx.conf" /opt/maria-site/nginx.conf
chmod 644 /opt/maria-site/nginx.conf
cd /opt/maria-site && docker compose restart
```

Контейнер работает от uid 101, поэтому конфиг обязан быть `644`.

## Дальнейшие деплои

Из-под `dsh`, без root:

```bash
"/home/dsh/Сайт Мария/tools/deploy-vps.sh"
```

Скрипт собирает сайт и синхронизирует `dist` в `/var/www/maria` с правами `644/755`.
Контейнер перезапускать не нужно — nginx читает файлы с диска.

## Откат

```bash
cd /opt/maria-site && docker compose down
rm -rf /opt/maria-site
```

Конфиг лежит одним каталогом, других сервисов не касается.
