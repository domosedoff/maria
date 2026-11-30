#!/usr/bin/env bash
# Сборка и выкладка статики на контейнер maria-site (Traefik)
set -euo pipefail

cd "$(dirname "$0")/.."

pnpm build
# --chmod обязателен: у dsh umask 077, без этого nginx (uid 101) не прочитает файлы
rsync -a --delete --chmod=D755,F644 dist/ /var/www/maria/
echo "Готово: https://maria.complexmedia.ru/"
