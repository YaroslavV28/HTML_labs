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
  const products = ['Клавиатура','Коврик','Монитор','Кабель USB-C'];
  show(`Массив: ${products.join(', ')}\nПервый: ${products[0]}\nПоследний: ${products[products.length - 1]}\nДлина: ${products.length}\nНесуществующий индекс: ${products[10]}`);
})();
