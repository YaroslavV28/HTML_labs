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
  var legacy = 'var';
  let count = 1;
  count += 2;
  const values = [legacy, count, true, null, undefined];
  const rows = values.map(value => `${String(value)} → ${typeof value}`);
  rows.push(`Number('5') + 2 = ${Number('5') + 2}`, `'5' + 2 = ${'5' + 2}`, `Boolean('0') = ${Boolean('0')}`);
  show(rows.join('\n'));
})();
