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
