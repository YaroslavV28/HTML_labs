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
