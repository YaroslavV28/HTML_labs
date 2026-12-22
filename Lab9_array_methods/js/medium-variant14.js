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
