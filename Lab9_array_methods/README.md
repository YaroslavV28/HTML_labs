# Лабораторная работа №9. Продвинутые методы массивов. reduce, sort, some, every

СКФУ · дисциплина «Frontend-разработка»  
Сафонов Ярослав Витальевич, ПИЖ-б-о-26-2  
Преподаватель: Альбекова Замира Мухамедалиевна  
Вариант №14, все три уровня. Ставрополь, 2026.

Репозиторий: https://github.com/YaroslavV28/HTML_labs

## Цель работы
Освоить reduce, sort, some, every, find, findIndex, join и split для обработки массивов и представления результатов в браузере.

## Задание

- Общий пример: [Анализ телеметрии РЭС](general/index.html).
- Вариант №14 · базовый уровень: [Журнал команд](basic-variant14/index.html).
- Вариант №14 · средний уровень: [Дашборд цифрового двойника](medium-variant14/index.html).
- Вариант №14 · продвинутый уровень: [Интерфейс оператора РЛС — учебный макет](advanced-variant14/index.html).

Повышенный уровень — статический учебный макет на вымышленных записях, без реального оборудования.

## Использованные методы

| Метод | Применение | Результат |
|---|---|---|
| reduce | Сумма, максимум, группировка | Число или словарь |
| sort | Числовой и строковый компараторы; копия массива | Упорядоченный список |
| some / every | Проверки, счётчик вызовов | Булево значение |
| find / findIndex | Составное условие поиска | Элемент или индекс |
| join / split | Простой CSV без кавычек | Строка или массив |

## Листинги ключевого кода

### Анализ телеметрии РЭС

Полный скрипт: [`js/general.js`](js/general.js). Общие функции: [`js/helpers.js`](js/helpers.js).

```javascript
const DATA = [
    {
        "name": "Температура",
        "time": "10:01",
        "status": "info",
        "value": 42.8,
        "category": "A"
    },
    {
        "name": "Давление",
        "time": "10:05",
        "status": "warning",
        "value": 101.3,
        "category": "Б"
    },
    {
        "name": "Напряжение",
        "time": "10:09",
        "status": "info",
        "value": 19.4,
        "category": "A"
    },
    {
        "name": "Частота",
        "time": "10:12",
        "status": "error",
        "value": 1.25,
        "category": "Б"
    },
    {
        "name": "Влажность",
        "time": "10:15",
        "status": "info",
        "value": 58,
        "category": "A"
    }
];

const EVENTS = [
    { time: '10:01', level: 'info', message: 'Старт системы' },
    { time: '10:05', level: 'warning', message: 'Температура выше нормы' },
    { time: '10:09', level: 'info', message: 'Опрос завершён' },
    { time: '10:12', level: 'error', message: 'Потеря связи' },
    { time: '10:15', level: 'info', message: 'Связь восстановлена' }
];
function render(rows) {
    const snapshot = JSON.stringify(rows);
    table('source', ['Название', 'Время', 'Статус', 'Значение', 'Группа'],
        rows.map(r => [r.name, r.time, r.status, r.value, r.category]));
    const valid = rows.every(r => Number.isFinite(r.value) && r.value >= 0 && typeof r.name === 'string');
    const invalid = rows.some(r => !Number.isFinite(r.value) || r.value < 0);
    if (!valid || invalid) {
        document.querySelectorAll('.output').forEach(el => { el.textContent = 'Ошибка: некорректные данные.'; });
        console.log('Валидация: ошибка');
        return;
    }
    const { sum, max } = summarize(rows);
    const groups = groupBy(EVENTS, 'level');
    show('reduce', [`Сумма: ${sum.toFixed(2)}`, `Максимум: ${max ?? 'нет данных'}`, counts(groups)]);
    const numbers = rows.map(r => r.value).sort((a,b) => a-b);
    const names = rows.map(r => r.name).sort((a,b) => a.localeCompare(b, 'ru'));
    const sorted = [...rows].sort((a,b) => a.status.localeCompare(b.status, 'ru') || a.time.localeCompare(b.time));
    show('sort', [`Числа: ${numbers.join(', ')}`, `Строки: ${names.join(' | ')}`,
        `По статусу и времени: ${sorted.map(r => `${r.status} ${r.time} — ${r.name}`).join('; ')}`,
        `Исходный массив сохранён: ${JSON.stringify(rows) === snapshot}`]);
    const first = EVENTS.find(e => e.level === 'warning');
    const index = EVENTS.findIndex(e => e.level === 'error');
    show('check', [`Есть показание > 100: ${rows.some(r => r.value > 100)}`, `Все значения неотрицательны: ${valid}`,
        `Первое предупреждение: ${first?.message ?? 'не найдено'}`, `Индекс первой ошибки журнала: ${index}`]);
    const csv = rows.map(r => [r.name, r.time, r.status, r.value, r.category].join(',')).join('\n');
    const parsed = csv ? csv.split('\n').map(line => {
        const [name,time,status,value,category] = line.split(',');
        return {name,time,status,value:Number(value),category};
    }) : [];
    show('strings', [`join: ${rows.map(r => r.name).join(' | ')}`, `CSV:\n${csv || 'пусто'}`,
        `split: восстановлено записей ${parsed.length}`]);
}
render(DATA);
```

### Журнал команд

Полный скрипт: [`js/basic-variant14.js`](js/basic-variant14.js). Общие функции: [`js/helpers.js`](js/helpers.js).

```javascript
const DATA = [
    {
        "name": "Открытие журнала",
        "time": "10:01",
        "status": "Успешно",
        "value": 120,
        "category": "A"
    },
    {
        "name": "Обновление страницы",
        "time": "10:03",
        "status": "Успешно",
        "value": 180,
        "category": "Б"
    },
    {
        "name": "Сохранение записи",
        "time": "10:05",
        "status": "Ошибка",
        "value": 320,
        "category": "A"
    },
    {
        "name": "Экспорт списка",
        "time": "10:07",
        "status": "Успешно",
        "value": 240,
        "category": "Б"
    },
    {
        "name": "Чтение архива",
        "time": "10:09",
        "status": "Ошибка",
        "value": 280,
        "category": "A"
    }
];

function render(rows) {
    const snapshot = JSON.stringify(rows);
    table('source', ['Название', 'Время', 'Статус', 'Значение', 'Группа'],
        rows.map(r => [r.name, r.time, r.status, r.value, r.category]));
    const valid = rows.every(r => Number.isFinite(r.value) && r.value >= 0 && typeof r.name === 'string');
    const invalid = rows.some(r => !Number.isFinite(r.value) || r.value < 0);
    if (!valid || invalid) {
        document.querySelectorAll('.output').forEach(el => { el.textContent = 'Ошибка: некорректные данные.'; });
        console.log('Валидация: ошибка');
        return;
    }
    const { sum, max } = summarize(rows);
    const groups = groupBy(rows, 'status');
    show('reduce', [`Сумма: ${sum.toFixed(2)}`, `Максимум: ${max ?? 'нет данных'}`, counts(groups)]);
    const numbers = rows.map(r => r.value).sort((a,b) => a-b);
    const names = rows.map(r => r.name).sort((a,b) => a.localeCompare(b, 'ru'));
    const sorted = [...rows].sort((a,b) => a.status.localeCompare(b.status, 'ru') || a.time.localeCompare(b.time));
    show('sort', [`Числа: ${numbers.join(', ')}`, `Строки: ${names.join(' | ')}`,
        `По статусу и времени: ${sorted.map(r => `${r.status} ${r.time} — ${r.name}`).join('; ')}`,
        `Исходный массив сохранён: ${JSON.stringify(rows) === snapshot}`]);
    const failed = r => r.status === 'Ошибка' || r.status === 'error';
    const compound = r => failed(r) && r.time >= '10:00';
    const first = rows.find(compound);
    const index = rows.findIndex(compound);
    show('check', [`Есть ошибка: ${rows.some(failed)}`, `Все значения неотрицательны: ${valid}`,
        `Первая ошибка после 10:00: ${first?.name ?? 'не найдена'}`, `Индекс: ${index}`]);
    const csv = rows.map(r => [r.name, r.time, r.status, r.value, r.category].join(',')).join('\n');
    const parsed = csv ? csv.split('\n').map(line => {
        const [name,time,status,value,category] = line.split(',');
        return {name,time,status,value:Number(value),category};
    }) : [];
    show('strings', [`join: ${rows.map(r => r.name).join(' | ')}`, `CSV:\n${csv || 'пусто'}`,
        `split: восстановлено записей ${parsed.length}`]);
}
render(DATA);
```

### Дашборд цифрового двойника

Полный скрипт: [`js/medium-variant14.js`](js/medium-variant14.js). Общие функции: [`js/helpers.js`](js/helpers.js).

```javascript
const DATA = [
    {
        "name": "Модель двигателя",
        "time": "10:01",
        "status": "Норма",
        "value": 92,
        "category": "A"
    },
    {
        "name": "Контур охлаждения",
        "time": "10:05",
        "status": "Проверка",
        "value": 72,
        "category": "Б"
    },
    {
        "name": "Модуль питания",
        "time": "10:06",
        "status": "Ошибка",
        "value": 48,
        "category": "A"
    },
    {
        "name": "Контроллер",
        "time": "10:08",
        "status": "Норма",
        "value": 98,
        "category": "Б"
    },
    {
        "name": "Модель корпуса",
        "time": "11:04",
        "status": "Проверка",
        "value": 80,
        "category": "A"
    }
];

function render(rows) {
    const snapshot = JSON.stringify(rows);
    table('source', ['Название', 'Время', 'Статус', 'Значение', 'Группа'],
        rows.map(r => [r.name, r.time, r.status, r.value, r.category]));
    const valid = rows.every(r => Number.isFinite(r.value) && r.value >= 0 && typeof r.name === 'string');
    const invalid = rows.some(r => !Number.isFinite(r.value) || r.value < 0);
    if (!valid || invalid) {
        document.querySelectorAll('.output').forEach(el => { el.textContent = 'Ошибка: некорректные данные.'; });
        console.log('Валидация: ошибка');
        return;
    }
    const { sum, max } = summarize(rows);
    const groups = groupBy(rows, 'status');
    show('reduce', [`Сумма: ${sum.toFixed(2)}`, `Максимум: ${max ?? 'нет данных'}`, counts(groups)]);
    const numbers = rows.map(r => r.value).sort((a,b) => a-b);
    const names = rows.map(r => r.name).sort((a,b) => a.localeCompare(b, 'ru'));
    const sorted = [...rows].sort((a,b) => a.status.localeCompare(b.status, 'ru') || a.time.localeCompare(b.time));
    show('sort', [`Числа: ${numbers.join(', ')}`, `Строки: ${names.join(' | ')}`,
        `По статусу и времени: ${sorted.map(r => `${r.status} ${r.time} — ${r.name}`).join('; ')}`,
        `Исходный массив сохранён: ${JSON.stringify(rows) === snapshot}`]);
    const failed = r => r.status === 'Ошибка' || r.status === 'error';
    const compound = r => failed(r) && r.time >= '10:00';
    const first = rows.find(compound);
    const index = rows.findIndex(compound);
    show('check', [`Есть ошибка: ${rows.some(failed)}`, `Все значения неотрицательны: ${valid}`,
        `Первая ошибка после 10:00: ${first?.name ?? 'не найдена'}`, `Индекс: ${index}`]);
    const csv = rows.map(r => [r.name, r.time, r.status, r.value, r.category].join(',')).join('\n');
    const parsed = csv ? csv.split('\n').map(line => {
        const [name,time,status,value,category] = line.split(',');
        return {name,time,status,value:Number(value),category};
    }) : [];
    show('strings', [`join: ${rows.map(r => r.name).join(' | ')}`, `CSV:\n${csv || 'пусто'}`,
        `split: восстановлено записей ${parsed.length}`]);
    show('group', [counts(groupBy(rows, 'category')), counts(groups), checkShortCircuit(),
        'Компаратор: сначала статус, затем время.']);
}
render(DATA);
```

### Интерфейс оператора РЛС — учебный макет

Полный скрипт: [`js/advanced-variant14.js`](js/advanced-variant14.js). Общие функции: [`js/helpers.js`](js/helpers.js).

```javascript
const DATA = [
    {
        "name": "Учебная запись А",
        "time": "10:01",
        "status": "Норма",
        "value": 12,
        "category": "A"
    },
    {
        "name": "Учебная запись Б",
        "time": "10:05",
        "status": "Проверка",
        "value": 25,
        "category": "Б"
    },
    {
        "name": "Учебная запись В",
        "time": "10:05",
        "status": "Проверка",
        "value": 25,
        "category": "A"
    },
    {
        "name": "Учебная запись Г",
        "time": "11:02",
        "status": "Ошибка",
        "value": 18,
        "category": "Б"
    },
    {
        "name": "Учебная запись Д",
        "time": "11:10",
        "status": "Норма",
        "value": 10,
        "category": "A"
    }
];

function render(rows) {
    const snapshot = JSON.stringify(rows);
    table('source', ['Название', 'Время', 'Статус', 'Значение', 'Группа'],
        rows.map(r => [r.name, r.time, r.status, r.value, r.category]));
    const valid = rows.every(r => Number.isFinite(r.value) && r.value >= 0 && typeof r.name === 'string');
    const invalid = rows.some(r => !Number.isFinite(r.value) || r.value < 0);
    if (!valid || invalid) {
        document.querySelectorAll('.output').forEach(el => { el.textContent = 'Ошибка: некорректные данные.'; });
        console.log('Валидация: ошибка');
        return;
    }
    const { sum, max } = summarize(rows);
    const groups = groupBy(rows, 'status');
    show('reduce', [`Сумма: ${sum.toFixed(2)}`, `Максимум: ${max ?? 'нет данных'}`, counts(groups)]);
    const numbers = rows.map(r => r.value).sort((a,b) => a-b);
    const names = rows.map(r => r.name).sort((a,b) => a.localeCompare(b, 'ru'));
    const sorted = [...rows].sort((a,b) => a.status.localeCompare(b.status, 'ru') || a.time.localeCompare(b.time));
    show('sort', [`Числа: ${numbers.join(', ')}`, `Строки: ${names.join(' | ')}`,
        `По статусу и времени: ${sorted.map(r => `${r.status} ${r.time} — ${r.name}`).join('; ')}`,
        `Исходный массив сохранён: ${JSON.stringify(rows) === snapshot}`]);
    const failed = r => r.status === 'Ошибка' || r.status === 'error';
    const compound = r => failed(r) && r.time >= '10:00';
    const first = rows.find(compound);
    const index = rows.findIndex(compound);
    show('check', [`Есть ошибка: ${rows.some(failed)}`, `Все значения неотрицательны: ${valid}`,
        `Первая ошибка после 10:00: ${first?.name ?? 'не найдена'}`, `Индекс: ${index}`]);
    const csv = rows.map(r => [r.name, r.time, r.status, r.value, r.category].join(',')).join('\n');
    const parsed = csv ? csv.split('\n').map(line => {
        const [name,time,status,value,category] = line.split(',');
        return {name,time,status,value:Number(value),category};
    }) : [];
    show('strings', [`join: ${rows.map(r => r.name).join(' | ')}`, `CSV:\n${csv || 'пусто'}`,
        `split: восстановлено записей ${parsed.length}`]);
    show('group', [counts(groupBy(rows, 'category')), counts(groups), checkShortCircuit(),
        'Компаратор: сначала статус, затем время.']);
    const nested = rows.reduce((acc, r) => {
        const byCategory = acc[r.category] ??= {};
        const hour = r.time.slice(0, 2);
        byCategory[hour] = (byCategory[hour] ?? 0) + 1;
        return acc;
    }, {});
    const total = parsed.filter(r => r.status === 'Проверка').reduce((acc,r) => acc+r.value,0);
    const stable = [...rows].sort((a,b) => a.value-b.value);
    show('advanced', [
        `filter → reduce: сумма условных показателей группы «Проверка»: ${total}`,
        `map → sort → join: ${names.join(' / ')}`,
        `Вложенные группы по метке и часу: ${JSON.stringify(nested)}`,
        `Стабильная сортировка по значению: ${stable.map(r=>r.name).join(' → ')}`,
        'При равных значениях сохраняется исходный порядок.',
        `CSV восстановлен без потерь: ${JSON.stringify(parsed) === snapshot}`,
        `Пустой набор: сумма ${summarize([]).sum}, максимум отсутствует`,
        `Один элемент: сумма ${summarize(DATA.slice(0,1)).sum}`,
        'Валидация пройдена. Исходные данные не изменены.'
    ]);
}
render(DATA);
document.getElementById('run').addEventListener('click', () => {
    const choice = document.getElementById('dataset').value;
    const datasets = { full: DATA, single: DATA.slice(0,1), empty: [],
        invalid: [{...DATA[0],value:-1}] };
    render(datasets[choice]);
});
```

## Результаты и скриншоты

Откройте страницы через index.html. Проверьте сортировку, проверки условий, CSV; в продвинутом уровне выберите пустой, одиночный и некорректный набор.


### Скриншоты из Chromium

![advanced-variant14](report/screenshots/advanced-variant14.png)

![basic-variant14](report/screenshots/basic-variant14.png)

![general](report/screenshots/general.png)

![index](report/screenshots/index.png)

![medium-variant14](report/screenshots/medium-variant14.png)

![mobile](report/screenshots/mobile.png)

### Проверка

Проверена обработка данных в браузере Chromium при прямой загрузке содержимого HTML, CSS и JS, а также ширина 1366, 400 и 320 px. Относительные пути проверены по структуре файлов. Переход на file:// в среде проверки заблокирован.

Проверены полный, пустой, одиночный и некорректный наборы данных в продвинутом примере.

W3C-валидация и отправка на GitHub не выполнялись.

## Вывод

Методы массивов позволяют выразить агрегацию, сортировку и проверки декларативно; сортировка копии сохраняет исходные данные.

## Инструкция по запуску

Распакуйте архив и откройте index.html двойным щелчком. Сервер, npm и сеть не требуются.

## Контрольные вопросы

1. **Сигнатура reduce.** array.reduce((acc, value, index, array) => next, initial). Начальный аккумулятор определяет тип результата и позволяет обработать пустой массив.
2. **Максимум.** `values.reduce((max, v) => Math.max(max, v), -Infinity)`; для пустого массива можно возвращать null.
3. **Группировка.** `rows.reduce((acc, r) => { (acc[r.status] ??= []).push(r); return acc; }, {})` создаёт словарь групп.
4. **Сортировка без компаратора.** sort по умолчанию сравнивает строковые представления: [10, 2, 1] превращается в [1, 10, 2]. Для чисел нужен (a, b) => a - b.
5. **Сортировка объектов.** Числа: `(a,b) => a.value-b.value`; строки: `(a,b) => a.name.localeCompare(b.name, "ru")`.
6. **some и every.** some проверяет хотя бы один элемент, every — все. Для [1,2,3] some(n => n===2) и every(n => n>0) истинны.
7. **find и findIndex.** find возвращает первый подходящий элемент или undefined, findIndex — его индекс или -1.
8. **Короткозамыкание.** some останавливается после первого true, every — после первого false. Это сокращает число вызовов предиката.
9. **CSV.** `["A","B"].join(",")` даёт строку A,B; `.split(",")` восстанавливает массив. Полноценный CSV с кавычками требует отдельного парсера.
10. **Сохранение массива.** `[...array].sort(compare)` и `[...array].reverse()` работают с копией. Сравнение снимков JSON.stringify до/после показывает неизменность простых данных.

## Git

Требуется не менее четырёх осмысленных коммитов. Публикация выполняется студентом в общем репозитории.
