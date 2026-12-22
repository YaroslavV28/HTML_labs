'use strict';
/** Пауза с возможностью отмены. */
function sleep(ms, signal) {
    return new Promise((resolve, reject) => {
        if (signal?.aborted) { reject(new DOMException('Отменено', 'AbortError')); return; }
        const finish = () => { signal?.removeEventListener('abort', abort); resolve(); };
        const timer = setTimeout(finish, ms);
        function abort() {
            clearTimeout(timer);
            signal?.removeEventListener('abort', abort);
            reject(new DOMException('Отменено', 'AbortError'));
        }
        signal?.addEventListener('abort', abort, { once: true });
    });
}
/** Имитация чтения учебной записи, не сетевой запрос. */
function request(name, { delay = 400, fail = false, offline = false, signal } = {}) {
    return new Promise((resolve, reject) => {
        sleep(delay, signal).then(() => {
            if (offline || !navigator.onLine) { reject(new Error('Сеть недоступна (учебный режим)')); return; }
            if (fail) { reject(new Error(`${name}: учебная ошибка`)); return; }
            const stage = name.startsWith('Этап');
            const status = name.endsWith('2') ? 'выполняется' : 'завершён';
            const sensor = name.startsWith('Датчик');
            const value = Number(name.split(' ').at(-1)) * 12.5;
            const detail = stage ? ` · статус: ${status}` : sensor ? ` · значение: ${value} ед.` : '';
            resolve(`${name}: данные получены${detail}`);
        }, reject);
    });
}
function withTimeout(promise, ms) {
    let timer;
    const timeout = new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error(`Таймаут ${ms} мс`)), ms);
    });
    return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}
/** Повтор только ограниченного числа раз, с экспоненциальной паузой. */
async function retry(operation, { attempts = 3, baseDelay = 150, signal, log = () => {} } = {}) {
    for (let attempt = 1; attempt <= attempts; attempt++) {
        try {
            log(`Попытка ${attempt}/${attempts}`);
            return await operation(attempt);
        } catch (error) {
            if (attempt === attempts || signal?.aborted || error.name === 'AbortError') throw error;
            const delay = baseDelay * 2 ** (attempt - 1);
            log(`Повтор через ${delay} мс`);
            await sleep(delay, signal);
        }
    }
}
const elapsed = start => `${Math.round(performance.now() - start)} мс`;
function describe(results) {
    return results.map(r => r.status === 'fulfilled' ? `OK: ${r.value}` : `Ошибка: ${r.reason.message}`);
}
function bind(id, action) {
    const button = document.getElementById(`btn-${id}`);
    const output = document.getElementById(`out-${id}`);
    button.addEventListener('click', async () => {
        button.disabled = true;
        output.textContent = 'Загрузка…\n';
        const log = line => { output.textContent += `${line}\n`; console.log(id, line); };
        try { await action(log); }
        catch (error) { log(`Ошибка: ${error.message}`); }
        finally { log('Завершено.'); button.disabled = false; }
    });
}
