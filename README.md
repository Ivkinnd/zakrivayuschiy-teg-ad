# Закрывающий тег

Итоговый проект курса «Веб-разработчик» — личный дневник из восьми записей о пути от фритрека до финального проекта.
Свёрстан по макету: пиксельная типографика, чёрно-белая сетка, неоновая тёмная тема, анимированные лайки и модальное окно.

## Демо

Ссылка на GitHub Pages появится здесь после публикации:
`https://<ваш-логин>.github.io/zakrivayuschiy-teg/`

## Что умеет проект

- две темы и режим «Авто» с определением системной темы; выбор сохраняется в `localStorage`;
- лайки: анимация сердца, смена подписи `Like` / `Unlike`, состояние `aria-pressed`;
- модальное окно «Сохранить на память» на нативном `<dialog>`: закрытие по кнопке, Esc и клику по фону;
- адаптив от 320px: отдельные картинки для мобильных и десктопа;
- `picture` с AVIF / WebP / JPEG и ленивой загрузкой;
- доступность: видимый фокус, `aria`-атрибуты, `prefers-reduced-motion`.

## Стек

HTML5, CSS3 (БЭМ, кастомные свойства, гриды, `clamp()`), vanilla JavaScript. Без сборки и зависимостей.

## Структура

```
.
├── index.html
├── fonts/            # Inter Variable и Press Start 2P, fonts.css
├── images/           # фото статей (avif/webp/jpg, d/m), фавиконы
├── scripts/
│   ├── set-theme.js  # переключение тем
│   ├── like.js       # лайки
│   └── dialog.js     # модальное окно
└── styles/
    ├── variables.css # токены
    ├── globals.css   # сброс стилей
    ├── style.css     # основные стили
    ├── animations.css
    └── themes.css    # светлая и тёмная темы
```

## Локальный запуск

Открыть `index.html` в браузере или поднять статический сервер:

```bash
python3 -m http.server 8000
```

и перейти на `http://localhost:8000`.

## Публикация на GitHub Pages

```bash
git init
git add .
git commit -m "Закрывающий тег: итоговый проект"
git branch -M main
git remote add origin https://github.com/<ваш-логин>/zakrivayuschiy-teg.git
git push -u origin main
```

Затем в репозитории: **Settings → Pages → Source: Deploy from a branch → Branch: `main`, папка `/ (root)` → Save**.
Через минуту сайт будет доступен по адресу `https://<ваш-логин>.github.io/zakrivayuschiy-teg/`.

## Автор

Дмитрий Ивкин — [GitHub](https://github.com/Ivkinnd)
