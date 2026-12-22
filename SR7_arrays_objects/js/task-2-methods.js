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
  const items = ['Клавиатура','Коврик','Монитор','Кабель'];
  const lines = [];
  function step(name, operation) {
    const before = items.join(', ');
    const returned = operation();
    lines.push(`${name}\nДо: ${before}\nПосле: ${items.join(', ')}\nВозврат: ${JSON.stringify(returned)}\n`);
  }
  step('push', () => items.push('USB-хаб'));
  step('pop', () => items.pop());
  step('unshift', () => items.unshift('Мышь'));
  step('shift', () => items.shift());
  step('splice', () => items.splice(3, 1, 'USB-хаб'));
  step('concat', () => items.concat(['Колонки','Мышь']));
  show(lines.join('\n'));
})();
