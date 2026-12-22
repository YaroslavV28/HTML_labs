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
