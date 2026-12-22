# Самостоятельная работа №8. Работа с CSS-переменными и темами

Северо-Кавказский федеральный университет, Институт перспективной инженерии, Департамент цифровых, робототехнических систем и электроники.  
Дисциплина: разработка веб-интерфейсов (учебный практикум).  
Студент: Сафонов Ярослав Витальевич  
Группа: ПИЖ-б-о-26-2  
Преподаватель: Альбекова Замира Мухамедалиевна  
Вариант: 14, все уровни и общий пример  
Ставрополь, 2026 г.  
Репозиторий: https://github.com/YaroslavV28/HTML_labs

## 1. Цель работы

Освоить CSS-переменные, их переопределение в медиазапросах и компонентах, смену тем через data-theme и localStorage, динамические размеры через calc() и clamp(). Научиться создавать адаптивные интерфейсы с настраиваемым оформлением.

## 2. Вариант и постановка задачи

Общий пример — панель РЭС; базовый №14 — панель механизмов; средний №14 — цифровой двойник; продвинутый №14 — статический учебный макет интерфейса оператора РЛС, настройка темы, палитры и масштаба без подключения к оборудованию.

## 3. Краткие теоретические сведения

CSS-переменные объявляются в :root и наследуются. var() подставляет значение и допускает резервное значение. Модификатор БЭМ меняет локальный токен, медиазапрос — размерные токены. data-theme на html выбирает палитру. JS восстанавливает настройку из localStorage, а ранний скрипт устанавливает тему до подключения CSS. Системный режим реагирует на изменение prefers-color-scheme.

## 4. Ход выполнения и ключевой код

### Переменные и методы

| Токен | Светлая тема | Тёмная тема | Высокий контраст | Назначение |
|---|---|---|---|---|
| `--bg` | #edf2f5 | #101923 | #000000 | фон |
| `--surface` | #ffffff | #1c2a38 | #000000 | панели |
| `--text` | #203544 | #edf4fa | #ffffff | текст |
| `--muted` | #526471 | #bac9d6 | #ffffff | подписи |
| `--border` | #cbd6dd | #536679 | #ffffff | границы |
| `--accent` | #20576b | #8cd8e3 | #ffeb3b | акцент по умолчанию |
| `--accent-text` | #ffffff | #10232c | #000000 | текст на акценте |
| `--good` | #17694f | #8ce2b3 | #9fff9f | статус нормы |
| `--warning` | #8a5708 | #ffd285 | #ffeb3b | предупреждение |
| `--warning-bg` | #fff3d6 | #403522 | #000000 | фон предупреждения |
| `--gap` | 0.75–1.25rem | аналогично | аналогично | адаптивный отступ |
| `--pad` | 0.9–1.4rem | аналогично | аналогично | поля |
| `--font` | system-ui | аналогично | аналогично | шрифт |
| `--radius` | .75rem | аналогично | аналогично | скругление |
| `--scale` | 1 | 1 | 1 | масштаб 85–130% |
| `--speed` | 180ms | аналогично | аналогично | переход, 0ms при reduced motion |

| Метод | Применение |
|---|---|
| `var()` | подстановка цвета, размера и локального токена карточки |
| `calc()` | размер шрифта, padding, ширина контента и высота layout |
| `clamp()` | адаптивный размер заголовка |
| `data-theme` | переключение палитры на корневом элементе |
| `localStorage` | JSON с режимом, акцентом и масштабом; отдельный ключ для уровня |
| `matchMedia()` | первичное системное предпочтение и динамическое обновление в системном режиме |

Общий пример и базовый уровень имеют две темы; средний добавляет контрастную, контекстные токены, адаптацию и плавные переходы. Продвинутый уровень добавляет системный режим, три акцента, масштабирование и сброс. В контрастной теме акцент фиксирован жёлтым для читаемости; выбор палитры восстанавливается после выхода из неё. Ранний inline-скрипт до CSS нужен специально для предотвращения вспышки темы; остальной JS внешний. Все данные статические, без функций управления реальными устройствами.

### CSS

```css
:root {
  --bg: #edf2f5;
  --surface: #ffffff;
  --text: #203544;
  --muted: #526471;
  --border: #cbd6dd;
  --accent: #20576b;
  --accent-text: #ffffff;
  --good: #17694f;
  --bad: #a22e35;
  --radius: 0.75rem;
  --gap: 1rem;
  --pad: 1.25rem;
  --font: system-ui, sans-serif;
  --scale: 1;
  --speed: 180ms;
}
* {
  box-sizing: border-box;
}
html {
  font-size: 100%;
}
body {
  margin: 0;
  min-height: 100vh;
  font-family: var(--font);
  font-size: calc(1rem * var(--scale));
  line-height: 1.55;
  color: var(--text);
  background: var(--bg);
}
a {
  color: var(--accent);
}
header, main, footer {
  width: min(calc(100% - 2 * var(--gap)), 82rem);
  margin-inline: auto;
}
header {
  margin-top: var(--gap);
  padding: var(--pad);
  background: var(--accent);
  color: var(--accent-text);
  border-radius: var(--radius);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--gap);
  flex-wrap: wrap;
}
header a {
  color: var(--accent-text);
}
h1 {
  margin: 0;
  font-size: clamp(1.35rem, calc(1.15rem + 1vw), 2rem);
  line-height: 1.25;
}
h2 {
  font-size: 1.15em;
  margin: 0 0 .75rem;
}
h3 {
  font-size: 1em;
  margin: 0 0 .5rem;
}
p {
  margin: .4rem 0;
}
main {
  display: grid;
  gap: var(--gap);
  padding-block: var(--gap);
}
footer {
  padding: var(--gap);
  color: var(--muted);
  text-align: center;
  font-size: .85em;
}
.panel, .card {
  min-width: 0;
  background: var(--card-bg, var(--surface));
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: var(--pad);
  box-shadow: 0 2px 6px rgba(0,0,0,.05);
}
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit,minmax(min(100%, 15rem),1fr));
  gap: var(--gap);
}
.card {
  border-top: .25rem solid var(--accent);
}
.card--warning {
  --card-bg: var(--warning-bg, #fff5dd);
  border-top-color: var(--warning, #9a5e06);
}
.card__value {
  font-size: 1.55em;
  font-weight: 700;
}
.card__note {
  color: var(--muted);
}
.controls, form {
  display: flex;
  flex-wrap: wrap;
  align-items: end;
  gap: .75rem;
}
label {
  display: grid;
  gap: .35rem;
  min-width: 0;
  flex: 1 1 10rem;
}
input, select, textarea, button {
  font: inherit;
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: .45rem;
  padding: .65em .8em;
  background: var(--surface);
  max-width: 100%;
  min-width: 0;
}
textarea {
  min-height: 5rem;
  width: 100%;
}
button {
  cursor: pointer;
  background: var(--accent);
  color: var(--accent-text);
  font-weight: 600;
}
button:hover {
  filter: brightness(1.1);
}
:focus-visible {
  outline: 3px solid var(--good);
  outline-offset: 3px;
}
.result {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  padding: var(--gap);
  border-radius: var(--radius);
  background: var(--bg);
  border-left: .25rem solid var(--good);
  margin-top: var(--gap);
}
.result--error {
  border-color: var(--bad);
  color: var(--bad);
}
.table-wrap {
  overflow-x: auto;
}
table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  padding: .65em;
  border-bottom: 1px solid var(--border);
  text-align: left;
}
th {
  background: var(--bg);
}
pre {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  font: .9em/1.6 Consolas, monospace;
}
small {
  color: var(--muted);
}
@media (max-width: 767px) { :root {
  --gap: .75rem;
  --pad: .9rem;
} }

/* Themes and scoped component tokens */
:root {
  --warning: #8a5708;
  --warning-bg: #fff3d6;
  --status-bg: #e4f3eb;
  --sidebar-width: 13rem;
  --header-height: 5rem;
  --font-min: 1.3rem;
  --font-max: 2rem;
}
[data-theme="dark"] {
  color-scheme: dark;
  --bg: #101923;
  --surface: #1c2a38;
  --text: #edf4fa;
  --muted: #bac9d6;
  --border: #536679;
  --accent: #8cd8e3;
  --accent-text: #10232c;
  --good: #8ce2b3;
  --bad: #ffb0b0;
  --warning: #ffd285;
  --warning-bg: #403522;
  --status-bg: #234539;
}
[data-theme="contrast"] {
  color-scheme: dark;
  --bg: #000000;
  --surface: #000000;
  --text: #ffffff;
  --muted: #ffffff;
  --border: #ffffff;
  --accent: #ffeb3b;
  --accent-text: #000000;
  --good: #9fff9f;
  --bad: #ffb0b0;
  --warning: #ffeb3b;
  --warning-bg: #000000;
  --status-bg: #000000;
}
[data-accent="blue"] {
  --accent: #174e9e;
}
[data-accent="violet"] {
  --accent: #6444a5;
}
[data-accent="green"] {
  --accent: #17694f;
}
[data-theme="dark"][data-accent="blue"] {
  --accent: #a4caff;
}
[data-theme="dark"][data-accent="violet"] {
  --accent: #d3baff;
}
[data-theme="dark"][data-accent="green"] {
  --accent: #9be4bf;
}
[data-theme="contrast"][data-accent] {
  --accent: #ffeb3b;
}
body, header, .panel, .card, input, select, button {
  transition: background-color var(--speed) ease, color var(--speed) ease, border-color var(--speed) ease;
}
h1 {
  font-size: clamp(calc(var(--font-min) * var(--scale)), calc(1.1rem * var(--scale) + 1vw), calc(var(--font-max) * var(--scale)));
}
.card {
  padding: calc(var(--pad) * var(--scale));
}
.card--warning {
  --card-bg: var(--warning-bg);
}
.status {
  display: inline-block;
  padding: calc(var(--gap) / 4) calc(var(--gap) / 2);
  color: var(--good);
  background: var(--status-bg);
  border: 1px solid currentColor;
  border-radius: var(--radius);
}
.status--warning {
  --good: var(--warning);
  --status-bg: var(--warning-bg);
}
.theme-layout {
  display: flex;
  flex-direction: column;
  min-height: calc(100vh - var(--header-height));
  gap: var(--gap);
}
.theme-sidebar {
  display: flex;
  flex-wrap: wrap;
  align-content: start;
  gap: calc(var(--gap) / 2);
}
.theme-sidebar h2 {
  width: 100%;
}
.theme-sidebar a {
  display: block;
  padding: calc(var(--gap) / 2);
}
.theme-content {
  display: grid;
  min-width: 0;
  gap: var(--gap);
}
.theme-settings {
  display: flex;
  flex-wrap: wrap;
  gap: var(--gap);
  align-items: end;
}
.theme-settings label {
  flex: 1 1 10rem;
}
.scale-controls {
  display: flex;
  gap: calc(var(--gap) / 2);
  align-items: center;
  flex-wrap: wrap;
}
@media (min-width: 768px) {
  :root {
  --gap: 1.25rem;
  --pad: 1.4rem;
}
  .theme-layout {
  flex-direction: row;
  align-items: start;
}
  .theme-sidebar {
  flex: 0 0 var(--sidebar-width);
}
  .theme-content {
  width: calc(100% - var(--sidebar-width) - var(--gap));
}
}
@media (prefers-reduced-motion: reduce) { :root {
  --speed: 0ms;
} }
```

### JavaScript

```js
'use strict';

(() => {
  const root = document.documentElement;
  const level = root.dataset.level;
  const STORAGE_KEY = 'sr8-settings-' + level;
  const preference = matchMedia('(prefers-color-scheme: dark)');
  const modeControl = document.getElementById('theme-mode');
  const accentControl = document.getElementById('accent');
  const scaleLabel = document.getElementById('scale-value');
  const status = document.getElementById('storage-status');
  let mode = root.dataset.mode;
  let accent = root.dataset.accent || 'blue';
  let scale = Number(root.style.getPropertyValue('--scale')) || 1;
  function applyTheme() {
    root.dataset.mode = mode;
    root.dataset.theme = mode === 'system' ? (preference.matches ? 'dark' : 'light') : mode;
    modeControl.value = mode;
    if (level === 'advanced') {
      root.dataset.accent = accent;
      root.style.setProperty('--scale', scale);
      accentControl.value = accent;
      scaleLabel.textContent = Math.round(scale * 100) + '%';
    }
    document.getElementById('theme-status').textContent = 'Активная тема: ' + ({light:'светлая',dark:'тёмная',contrast:'высокий контраст'}[root.dataset.theme]);
    console.log('Тема:', root.dataset.theme, 'режим:', mode, 'масштаб:', scale);
  }
  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({mode, accent, scale}));
      status.textContent = 'Настройки сохранены в localStorage.';
    } catch (error) {
      status.textContent = 'Хранилище недоступно. Для сохранения откройте страницу через localhost.';
    }
  }
  modeControl.addEventListener('change', () => { mode = modeControl.value; applyTheme(); save(); });
  preference.addEventListener('change', () => { if (mode === 'system') applyTheme(); });
  if (level === 'advanced') {
    accentControl.addEventListener('change', () => { accent = accentControl.value; applyTheme(); save(); });
    function changeScale(delta) {
      scale = Math.min(1.3, Math.max(.85, Math.round((scale + delta) * 100) / 100));
      applyTheme(); save();
    }
    document.getElementById('larger').addEventListener('click', () => changeScale(.05));
    document.getElementById('smaller').addEventListener('click', () => changeScale(-.05));
    document.getElementById('reset').addEventListener('click', () => { mode = 'system'; accent = 'blue'; scale = 1; applyTheme(); save(); });
  }
  applyTheme();
  save();
})();
```

### Раннее восстановление темы

```html
<script>
  // Установка темы до загрузки CSS: предотвращает вспышку светлого фона.
  (() => {
    const root = document.documentElement;
    const level = "advanced";
    const key = 'sr8-settings-' + level;
    const modes = level === 'advanced' ? ['system','light','dark','contrast'] : level === 'medium' ? ['light','dark','contrast'] : ['light','dark'];
    const systemDark = matchMedia('(prefers-color-scheme: dark)').matches;
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(key) || '{}') || {}; } catch (_) { /* storage unavailable */ }
    const mode = modes.includes(saved.mode) ? saved.mode : level === 'advanced' ? 'system' : systemDark ? 'dark' : 'light';
    root.dataset.level = level;
    root.dataset.mode = mode;
    root.dataset.theme = mode === 'system' ? (systemDark ? 'dark' : 'light') : mode;
    if (level === 'advanced') {
      root.dataset.accent = ['blue','violet','green'].includes(saved.accent) ? saved.accent : 'blue';
      const scale = typeof saved.scale === 'number' && Number.isFinite(saved.scale) ? Math.min(1.3, Math.max(.85, saved.scale)) : 1;
      root.style.setProperty('--scale', scale);
    }
  })();
  </script>
```

### Проверка контрастности

Расчёт отношения относительных яркостей по формуле WCAG. Обычный текст должен иметь не менее 4,5:1. Проверены основные пары, не полный аудит доступности.

| Тема | Текст / фон карточки | Вторичный текст / карточка | Текст / карточка предупреждения | Предупреждение / фон | Текст кнопки / худший акцент |
|---|---:|---:|---:|---:|---:|
| light | 12.70:1 | 6.14:1 | 11.51:1 | 5.52:1 | 6.62:1 |
| dark | 13.16:1 | 8.63:1 | 10.81:1 | 8.46:1 | 9.42:1 |
| contrast | 21.00:1 | 21.00:1 | 21.00:1 | 17.20:1 | 17.20:1 |

## 5. Скриншоты

Снимки сделаны в Chromium при загрузке содержимого исходных файлов напрямую: переходы на file:// и localhost в среде проверки заблокированы. Это не снимки с компьютера студента.

![advanced-mobile](report/screenshots/advanced-mobile.png)

![advanced-variant14-contrast](report/screenshots/advanced-variant14-contrast.png)

![advanced-variant14-dark](report/screenshots/advanced-variant14-dark.png)

![advanced-variant14-light](report/screenshots/advanced-variant14-light.png)

![basic-variant14-dark](report/screenshots/basic-variant14-dark.png)

![basic-variant14-light](report/screenshots/basic-variant14-light.png)

![general-dark](report/screenshots/general-dark.png)

![general-light](report/screenshots/general-light.png)

![medium-variant14-contrast](report/screenshots/medium-variant14-contrast.png)

![medium-variant14-dark](report/screenshots/medium-variant14-dark.png)

![medium-variant14-light](report/screenshots/medium-variant14-light.png)

## 6. Результаты и вывод

Проверены переключение светлой, тёмной и контрастной тем, акцент, масштаб, сброс и реакция на системное предпочтение. CSS-переменные уменьшают повторение свойств. Синтаксис внешнего JS проверен Node.js. Фактическое сохранение после перезагрузки на нормальном origin не подтверждено: браузер проверки блокирует переходы на локальные URL, поэтому проверка выполнялась через прямую загрузку содержимого. На компьютере студента проверить через localhost и DevTools → Application → Local Storage.

Проверены ширины 1366, 400 и 320 px без горизонтального переполнения. Официальный валидатор W3C не запускался. История Git, тег и публикация пока не подтверждены.

## 7. Ответы на контрольные вопросы

1. **CSS-переменные и Sass** — Custom properties действуют в браузере, наследуются и доступны JS. Переменные Sass/Less вычисляются при сборке.

2. **Объявление и использование** — :root { --gap: 1rem; } затем padding: var(--gap);.

3. **:root** — Псевдокласс корневого элемента html. Его переменные обычно наследуются всем документом.

4. **Резервное значение** — color: var(--accent, #20576b); — второй аргумент используется, когда переменная отсутствует или имеет гарантированно недопустимое значение.

5. **Контекстный модификатор** —  .card { background: var(--card-bg, var(--surface)); } .card--warning { --card-bg: var(--warning-bg); }.

6. **Медиазапрос** — @media (min-width: 768px) { :root { --gap: 1.25rem; } } — меняется единый токен вместо повторения правил.

7. **Смена темы** — CSS [data-theme="dark"] { --bg: #101923; }; JS document.documentElement.dataset.theme = "dark";.

8. **localStorage** — Хранит выбор между загрузками страницы для одного origin. JSON.stringify сохраняет настройки, JSON.parse восстанавливает; ошибки доступа обрабатываются.

9. **Системная тема** — matchMedia("(prefers-color-scheme: dark)").matches определяет предпочтение; событие change позволяет обновлять системный режим.

10. **calc и переменные** — padding: calc(var(--pad) * var(--scale)); вокруг + и - необходимы пробелы, результат должен иметь допустимый для свойства тип.

## 8. Список источников

1. MDN — Using CSS custom properties — https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_cascading_variables/Using_CSS_custom_properties
2. MDN — localStorage — https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage
3. MDN — prefers-color-scheme — https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-color-scheme
4. W3C — WCAG 2.2 — https://www.w3.org/TR/WCAG22/

Ссылки приведены для самостоятельной проверки и изучения; фактическое посещение в текущей среде не проверялось.

## 9. Инструкция по запуску

Открыть `index.html` двойным щелчком в современном браузере. Внешние CSS и JS используют относительные пути. npm и интернет не нужны. Для отчёта рекомендуется сделать снимки результата и консоли F12.

Для надёжной проверки localStorage рекомендуется открыть папку через VS Code Live Server либо, если установлен Python, выполнить `python -m http.server 8000` в корне проекта и открыть `http://localhost:8000`. В режиме file:// поведение localStorage зависит от браузера; при недоступности выводится сообщение.

## 10. Git

Не менее четырёх осмысленных коммитов в main или master.
