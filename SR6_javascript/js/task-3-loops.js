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
  let sum = 0;
  for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) continue;
    sum += i;
  }
  let i = 3;
  const countdown = [];
  while (i > 0) { countdown.push(i); i--; }
  const day = 6;
  let label;
  switch (day) { case 6: case 7: label = 'Выходной'; break; default: label = 'Рабочий день'; }
  show(`Сумма нечётных: ${sum}\nОбратный отсчёт: ${countdown.join(', ')}\nДень ${day}: ${label}`);
})();
