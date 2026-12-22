# Лабораторная работа №10. Асинхронный JavaScript. Промисы и async/await

СКФУ · дисциплина «Frontend-разработка»  
Сафонов Ярослав Витальевич, ПИЖ-б-о-26-2  
Преподаватель: Альбекова Замира Мухамедалиевна  
Вариант №14, все три уровня. Ставрополь, 2026.

Репозиторий: https://github.com/YaroslavV28/HTML_labs

## Цель работы
Освоить промисы, цепочки then/catch/finally, async/await, обработку ошибок, Promise.all, race и allSettled на локальных демонстрационных данных.

## Задание

- Общий пример: [Асинхронная загрузка телеметрии РЭС](general/index.html).
- Вариант №14 · базовый уровень: [Статус этапа производства](basic-variant14/index.html).
- Вариант №14 · средний уровень: [Статусы этапов производства](medium-variant14/index.html).
- Вариант №14 · продвинутый уровень: [Интерфейс оператора РЛС — учебный макет](advanced-variant14/index.html).

Повышенный уровень — статический учебный макет на вымышленных записях, без реального оборудования.

## Использованные методы

| Метод | Применение | Результат |
|---|---|---|
| new Promise | Локальная задержка | Успех или отказ |
| then / catch / finally | Цепочка и обработка ошибок | Результат и завершение |
| async/await, try/catch | Ожидание и обработка | Читаемая последовательность |
| Promise.all | Параллельное ожидание | Все результаты либо отказ |
| Promise.race | Таймаут | Первый исход |
| Promise.allSettled | Частичные отказы | Массив исходов |
| AbortController | Отмена локальной очереди | Прерванные операции |
| Map | Кэш учебной строки с TTL | Новая или кэшированная запись |

## Листинги ключевого кода

### Асинхронная загрузка телеметрии РЭС

Полный скрипт: [`js/general.js`](js/general.js). Общие функции: [`js/helpers.js`](js/helpers.js).

```javascript
const LABEL = "Датчик";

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
```

### Статус этапа производства

Полный скрипт: [`js/basic-variant14.js`](js/basic-variant14.js). Общие функции: [`js/helpers.js`](js/helpers.js).

```javascript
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
```

### Статусы этапов производства

Полный скрипт: [`js/medium-variant14.js`](js/medium-variant14.js). Общие функции: [`js/helpers.js`](js/helpers.js).

```javascript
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
```

### Интерфейс оператора РЛС — учебный макет

Полный скрипт: [`js/advanced-variant14.js`](js/advanced-variant14.js). Общие функции: [`js/helpers.js`](js/helpers.js).

```javascript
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
```

## Результаты и скриншоты

Откройте страницы через index.html. Запустите цепочку, ошибку, таймаут и частичный отказ; для продвинутого уровня проверьте отмену, сравнение времени, кэш и учебный офлайн-режим.


### Скриншоты из Chromium

![advanced-variant14](report/screenshots/advanced-variant14.png)

![basic-variant14](report/screenshots/basic-variant14.png)

![general](report/screenshots/general.png)

![index](report/screenshots/index.png)

![medium-variant14](report/screenshots/medium-variant14.png)

![mobile](report/screenshots/mobile.png)

### Проверка

Проверена обработка данных в браузере Chromium при прямой загрузке содержимого HTML, CSS и JS, а также ширина 1366, 400 и 320 px. Относительные пути проверены по структуре файлов. Переход на file:// в среде проверки заблокирован.

Проверены успешная загрузка, обработка ошибки, таймаут, частичные отказы, повтор, очередь, отмена, сравнение времени, кэширование и имитация офлайн. Реальная сеть не используется.

W3C-валидация и отправка на GitHub не выполнялись.

## Вывод

Промисы позволяют управлять асинхронными операциями, обрабатывать частичные отказы и освобождать интерфейс после завершения. Таймаут не отменяет запрос сам по себе; отмена реализуется отдельно.

## Инструкция по запуску

Распакуйте архив и откройте index.html двойным щелчком. Сервер, npm и сеть не требуются.

## Контрольные вопросы

1. **Промис.** Объект будущего результата: pending, fulfilled, rejected. Из pending он переходит в одно из двух конечных состояний.
2. **then и catch.** then обрабатывает успешный результат, catch — отказ. then(onFulfilled, onRejected) допустим, но второй аргумент не ловит ошибки внутри onFulfilled этого же вызова.
3. **finally.** Выполняется при любом исходе, аргументов не получает. Обычно передаёт исходный результат дальше, но собственная ошибка заменяет его.
4. **Ошибка в цепочке.** Добавить catch после then. Без обработчика отклонение может стать необработанным и вызвать событие unhandledrejection.
5. **async и await.** async всегда возвращает Promise. await допустим внутри async, а также на верхнем уровне ES-модуля.
6. **Сравнение синтаксиса.** then удобен для коротких цепочек преобразования, async/await — для последовательной логики и try/catch. Оба используют промисы.
7. **all и allSettled.** all отклоняется при первом отказе; allSettled дожидается всех исходов. all нужен для полностью обязательных данных, allSettled — для независимых карточек.
8. **race.** Возвращает исход первого завершившегося промиса. Для таймаута соревнуются запрос и промис, отклоняемый таймером.
9. **Последовательно и параллельно.** В цикле await операции стартуют по очереди; Promise.all ждёт заранее запущенные операции одновременно. Время обычно близко к длительности самой долгой.
10. **Необработанные ошибки.** Использовать catch или try/catch вокруг await, не оставлять отклонённые промисы без обработчика. В DevTools полезны Console, Sources и остановка на исключениях.

## Git

Требуется не менее четырёх осмысленных коммитов. Публикация выполняется студентом в общем репозитории.
