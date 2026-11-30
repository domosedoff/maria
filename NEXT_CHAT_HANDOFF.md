# Handoff

Обновлено: 2026-11-30

## Где мы

Стек: Astro 7 + Decap CMS + Cloudflare Pages. Главная собрана в стиле «Минерал и вода»,
dev-сервер: `pnpm dev` → http://127.0.0.1:4321.
Исследование конкурентов готово (`docs/research/`), структура из 8 страниц описана
(`docs/site-structure.md`), SEO-план — (`docs/seo-plan.md`). Дизайн: выбран B «Минерал и вода».

## Что дальше

1. Запушить репозиторий в GitHub (deploy key от владельца) и подключить Cloudflare Pages.
2. Подключить OAuth-воркер для входа в Decap (`/admin`).
3. Заменить заглушки: фото, сканы дипломов, отзывы, цены, endpoint формы.

## Важное

- Поддомен для разработки: `maria.complexmedia.ru`, закрыт noindex до запуска.
- Next.js отклонён в пользу Astro (решение владельца, 2026-11-30).
- Глобальные правила в `~/.dsh/AGENTS.md` менять нельзя (просьба владельца).
- Панель браузера в DSH Web включена через патч профиля `~/.dsh/profiles/web/cordis.patch.yml`.
- Канал Марии: https://t.me/boss_psychosomatics_psychology, читается через t.me/s/ без Telegram.
