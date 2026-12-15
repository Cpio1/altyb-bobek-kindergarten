# «Алтын-Бөбек» — сайт бөбекжай-балабақшасы

Next.js (App Router) + TypeScript + Tailwind CSS v4 + Lucide + Motion. Двуязычный (KZ по умолчанию / RU), всегда светлая тема.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # статическая сборка в out/
npm start        # локальный просмотр out/
```

## Куда класть файлы (подключаются автоматически при dev/build)

| Что | Куда | Где показывается |
|---|---|---|
| Главное фото | `public/main-page.png` (или jpg/webp) | Главный экран |
| Фото или видео | `public/main-page2.jpg` **или** `public/main-page2.mp4` (+ необязательный `main-page2-poster.jpg`) | «Біз туралы» |
| Логотип (PNG без фона) | `public/logo.png` | Шапка |
| Галерея | `public/gallery/*.jpg/png/webp` | «Галерея» (12 на страницу, пагинация) |
| Фото питания | `public/food/breakfast.*`, `lunch.*`, `snack.*`, `fourth.*` | «Тамақтану» |
| Документы PDF | `public/documents/*.pdf` | «Құжаттар» |

Пока файлов нет, вместо них показываются иллюстрации или нейтральные пустые состояния (без вымышленных данных).

## Что настроить вручную

- `src/lib/site.ts` — телефон, `whatsapp: true/false`, `twoGisFirmId` (ID подтверждённой карточки 2GIS; пока кнопка открывает поиск 2GIS по адресу).
- `src/lib/documents.ts` — ссылки Google Drive / внешние PDF с названиями на двух языках.
- `src/lib/extra.ts` — дополнительные занятия (секция и пункт меню появятся автоматически).
- Тексты: `src/lib/i18n/kz.ts` и `src/lib/i18n/ru.ts` (типизированный словарь — TypeScript не даст пропустить перевод).

## Деплой (Hoster.kz)

Каждый push в `main` запускает `.github/workflows/deploy.yml`: сборка → проверка `out/` → публикация содержимого `out/` в ветку `hoster`. Оттуда файлы забирает Plesk Git в `/httpdocs`.

Ветку `hoster` вручную не редактируйте: она полностью перезаписывается при каждой сборке. Правки вносите только в `main`.
