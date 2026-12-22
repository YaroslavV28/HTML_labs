'use strict';
/** Вывод результата на страницу и в консоль. */
function show(id, lines) {
    document.getElementById(id).textContent = lines.join('\n');
    console.log(id, ...lines);
}
function table(id, headings, rows) {
    const el = document.getElementById(id);
    el.replaceChildren();
    const header = el.createTHead().insertRow();
    headings.forEach(name => {
        const th = document.createElement('th');
        th.scope = 'col';
        th.textContent = name;
        header.append(th);
    });
    const body = el.createTBody();
    rows.forEach(row => {
        const tr = body.insertRow();
        row.forEach(value => { tr.insertCell().textContent = value; });
    });
}
const groupBy = (rows, key) => rows.reduce((acc, row) => {
    (acc[row[key]] ??= []).push(row);
    return acc;
}, Object.create(null));
const counts = groups => Object.entries(groups).map(([key, rows]) => `${key}: ${rows.length}`).join(' · ');
function summarize(rows) {
    const values = rows.map(row => row.value);
    const sum = values.reduce((acc, value) => acc + value, 0);
    const max = values.reduce((acc, value) => acc === null || value > acc ? value : acc, null);
    return { sum, max };
}
function checkShortCircuit() {
    const large = Array.from({ length: 10000 }, (_, i) => i);
    let someCount = 0;
    let everyCount = 0;
    large.some(n => { someCount++; return n === 2; });
    large.every(n => { everyCount++; return n < 3; });
    return `some: ${someCount} вызова из ${large.length}; every: ${everyCount} вызова из ${large.length}`;
}
