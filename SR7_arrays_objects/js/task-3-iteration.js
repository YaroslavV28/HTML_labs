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
  const products = [{title:'Клавиатура',price:7900},{title:'Коврик',price:590},{title:'Монитор',price:24900},{title:'USB-хаб',price:1290},{title:'Мышь',price:1500}];
  byId('source').textContent = products.map(item => `${item.title}: ${item.price} ₽`).join('\n');
  function calculate() {
    const limit = number('limit'), discount = number('discount');
    if (!Number.isFinite(limit) || limit < 0 || !Number.isFinite(discount) || discount < 0 || discount > 100) { show('Проверьте лимит и скидку (0–100).',true); return; }
    const before = JSON.stringify(products);
    const budget = products.filter(item => item.price < limit).map(item => ({...item, finalPrice: Math.round(item.price * (1 - discount / 100))}));
    const lines = [];
    budget.forEach(item => lines.push(`${item.title}: ${item.price} → ${item.finalPrice} ₽`));
    show(`${lines.join('\n') || 'Подходящих товаров нет.'}\nИсходный массив не изменился: ${before === JSON.stringify(products) ? 'да' : 'нет'}`);
    console.table(budget);
  }
  byId('form').addEventListener('submit', event => {event.preventDefault();calculate();});
  calculate();
})();
