# Лендинг Stellas

Статический сайт: HTML, CSS, JS. Сборка не нужна.

- Цена, ссылка на оплату, контакты и число гайдов: `js/config.js`
- Тексты: `index.html`
- Цвета, шрифты, отступы: переменные в начале `css/style.css`
- Анимация: `js/main.js`

## Публикация

Живёт в репозитории stellasdeutsch-dev.github.io, папка `12-tablic`. Адрес: https://stellasdeutsch-dev.github.io/12-tablic/
Если адрес изменится, поправь `og:url`, `og:image` и `canonical` в `index.html`.

Копия сайта stellas-doma, отличается вторым блоком (PDF с таблицами). PDF собирается в `build/pdf`: `node render.mjs 12-tablic`.
