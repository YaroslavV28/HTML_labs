'use strict';

(() => {
  const byId = id => document.getElementById(id);
  function show(message, error = false) {
    const output = byId('result');
    output.textContent = message;
    output.classList.toggle('result--error', error);
    console.log(message);
  }
  function number(id) {
    const raw = byId(id).value.trim();
    return raw === '' ? NaN : Number(raw);
  }
  const fmt = value => new Intl.NumberFormat('ru-RU', {maximumFractionDigits: 6}).format(value);
  const PI = Math.PI;
  let operationsCount = 0;
  let lastResult = null;
  const areaRect = function (a, b) { return a * b; };
  const areaCircle = r => PI * r ** 2;
  const areaTriangle = (a, b) => a * b / 2;
  function calculateArea(figure, a, b) {
    switch (figure) {
      case 'rect': return areaRect(a, b);
      case 'circle': return areaCircle(a);
      case 'triangle': return areaTriangle(a, b);
      default: return null;
    }
  }
  function handleSubmit(event) {
    event.preventDefault();
    const figure = byId('figure').value;
    const a = number('a');
    const b = number('b');
    if (!Number.isFinite(a) || a <= 0 || (figure !== 'circle' && (!Number.isFinite(b) || b <= 0))) {
      show('Введите положительные числовые параметры.', true);
      return;
    }
    const area = calculateArea(figure, a, b);
    if (area === null || !Number.isFinite(area)) { show('Расчёт невозможен.', true); return; }
    lastResult = area;
    operationsCount++;
    show(`Площадь: ${fmt(lastResult)} кв. ед.\nРасчёт № ${operationsCount}`);
  }
  byId('figure').addEventListener('change', () => { byId('b').disabled = byId('figure').value === 'circle'; });
  byId('form').addEventListener('submit', handleSubmit);
  const rows = [];
  for (let r = 1; r <= 10; r++) rows.push({radius: r, area: Number(areaCircle(r).toFixed(2))});
  byId('circle-table').textContent = rows.map(row => `${row.radius} → ${row.area}`).join('\n');
  console.table(rows);
})();
