const LABEL = "Этап";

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
