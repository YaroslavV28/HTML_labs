const LABEL = "Учебная запись";

// Цепочка передаёт значение в следующий then; finally выполняется всегда.
bind('chain', log => request(`${LABEL} 1`)
    .then(data => { log(data); return data.toUpperCase(); })
    .then(text => log(`Преобразование: ${text}`))
    .catch(error => log(`catch: ${error.message}`))
    .finally(() => log('finally: цепочка завершена')));
bind('async', async log => {
    try { log(await request(`${LABEL} 2`)); }
    catch (error) { log(`try/catch: ${error.message}`); }
    finally { log('finally: операция окончена'); }
});
bind('error', async log => {
    await request(`${LABEL} 3`, { fail: true })
        .then(log)
        .catch(error => log(`Перехвачено: ${error.message}`))
        .finally(() => log('finally: ресурсы освобождены'));
    try { await request(`${LABEL} 4`, { fail: true }); }
    catch (error) { log(`try/catch: ${error.message}`); }
});

// Параллельное ожидание и частичные отказы.
bind('all', async log => {
    const start = performance.now();
    const results = await Promise.all([1, 2, 3].map(n => request(`${LABEL} ${n}`)));
    results.forEach(log);
    log(`Время: ${elapsed(start)}`);
});
bind('race', async log => {
    log('Задержка 900 мс; предел 500 мс.');
    const controller = new AbortController();
    try { log(await withTimeout(request(`${LABEL} 1`, { delay: 900, signal: controller.signal }), 500)); }
    finally { controller.abort(); }
});
bind('settled', async log => {
    const results = await Promise.allSettled([1, 2, 3].map(n => request(`${LABEL} ${n}`, { fail: n === 2 })));
    describe(results).forEach(log);
    log('Все операции завершились, доступные данные сохранены.');
});

bind('retry', async log => {
    log(await retry(attempt => request(`${LABEL} 1`, { fail: attempt < 3 }), { log }));
});

// Очередь: два обработчика одновременно, исключительно демонстрационные записи.
async function runQueue(items, operation, limit, signal) {
    let next = 0;
    const results = [];
    async function worker() {
        while (next < items.length && !signal.aborted) {
            const index = next++;
            try { results[index] = { status: 'fulfilled', value: await operation(items[index]) }; }
            catch (reason) { results[index] = { status: 'rejected', reason }; }
        }
    }
    await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
    return items.map((_, i) => results[i] ?? { status: 'rejected', reason: new Error('Не запущено: отменено') });
}
let controller;
const cancel = document.getElementById('cancel');
cancel.addEventListener('click', () => controller?.abort());
bind('queue', async log => {
    controller = new AbortController();
    const signal = controller.signal;
    cancel.disabled = false;
    log('6 учебных записей, не более 2 одновременно.');
    try {
        const results = await runQueue([1,2,3,4,5,6], n => request(`${LABEL} ${n}`, {
            delay: 700, fail: n === 3, signal
        }), 2, signal);
        describe(results).forEach(log);
        log(signal.aborted ? 'Очередь отменена.' : 'Доступные записи отображены.');
    } finally { cancel.disabled = true; controller = undefined; }
});
bind('compare', async log => {
    const jobs = [1,2,3].map(n => request(`${LABEL} ${n}`, { fail: n === 2 }));
    const settled = Promise.allSettled(jobs);
    try { await Promise.all(jobs); }
    catch (error) { log(`all отклонён: ${error.message}`); }
    log('allSettled:');
    describe(await settled).forEach(log);
});
bind('timing', async log => {
    let start = performance.now();
    for (const n of [1,2,3]) await request(`${LABEL} ${n}`);
    log(`Последовательно: ${elapsed(start)}`);
    start = performance.now();
    await Promise.all([1,2,3].map(n => request(`${LABEL} ${n}`)));
    log(`Параллельно: ${elapsed(start)}`);
});
// Кэш иллюстрирует TTL на условной строке; при ошибке старое значение явно помечается.
const cache = new Map();
const TTL = 5000;
async function readDemo(log, offline = false) {
    const key = 'demo';
    const saved = cache.get(key);
    if (!offline && saved && Date.now() < saved.expires) {
        log(`Кэш: ${saved.value}`); return;
    }
    try {
        const value = await request('Демонстрационная карточка', { offline });
        cache.set(key, { value, expires: Date.now() + TTL });
        log(`Новая запись: ${value}. TTL 5 с.`);
    } catch (error) {
        if (saved) log(`Устаревшая копия: ${saved.value}; причина: ${error.message}`);
        else log(`Данных пока нет: ${error.message}`);
    }
}
bind('cache', log => readDemo(log));
bind('offline', async log => {
    log('Принудительно имитируется отсутствие сети.');
    await readDemo(log, true);
});
