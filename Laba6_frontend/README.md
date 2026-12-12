# Лабораторная работа № 6 — Формы и таблицы в HTML

## Проект
Личный сайт Ярослава. В рамках лабораторной добавлены HTML-формы, семантические таблицы и адаптивные стили.

## Страницы
- `index.html` — форма подписки на новости (POST, email, required).
- `about.html` — таблица навыков.
- `friends.html` — таблица контактов (демонстрационные данные).
- `hobbies.html` — таблица увлечений.
- `group.html` — пример расписания с объединением строк (`rowspan`).
- `sps.html` — архитектурные слои, матрица интерфейсов, реестр компонентов (`rowspan`/`colspan`), форма конфигурирования и таблица телеметрии.
- `contacts.html` — форма обратной связи с HTML5-валидацией и согласием.

## Реализовано
- Формы с `method="post"`, `label`/`for`, `fieldset`/`legend`.
- Встроенная HTML5-валидация: `required`, `type="email"`, `min`, `max`, `minlength`, `maxlength`.
- Семантические таблицы: `caption`, `thead`, `tbody`, `tfoot`, `th`, `td`, `scope`.
- Объединение ячеек через `rowspan` и `colspan`.
- CSS-состояния `:focus`, `:hover`, `:disabled`, `:invalid`; выделение тревожного статуса телеметрии.
- Адаптивная вёрстка и горизонтальная прокрутка таблиц на узких экранах.

## Важно
Формы являются учебной frontend-демонстрацией. Серверный обработчик не подключён, поэтому данные фактически не сохраняются. Расписание, контакты и телеметрия приведены как демонстрационные значения.

Макет Figma в исходных материалах проекта не приложен. Перед сдачей следует сверить цвета, размеры и отступы с выданным преподавателем макетом и добавить скриншоты Figma в отчёт.

## Проверка локально
Откройте `index.html` в браузере или запустите локальный сервер из папки проекта:
```bash
python -m http.server 8000
```
Затем перейдите по адресу `http://localhost:8000`.

## Рекомендуемые коммиты
```bash
git add index.html about.html friends.html hobbies.html group.html contacts.html
git commit -m "feat: add forms and data tables to site pages"

git add sps.html
git commit -m "feat: add system architecture and telemetry dashboard"

git add style.css README.md
git commit -m "style: add responsive forms and tables"
```
