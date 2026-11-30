#!/usr/bin/env bash
# Сборка и выкладка статики на контейнер maria-site (Traefik)
set -euo pipefail

cd "$(dirname "$0")/.."

pnpm build
rsync -a --delete dist/ /var/www/maria/
echo "Готово: https://maria.complexmedia.ru/"
