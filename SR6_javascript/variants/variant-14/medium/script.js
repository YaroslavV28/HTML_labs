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
  function applyDiscount(price, ...percents) {
    if (!Number.isFinite(price) || price < 0 || !percents.every(p => Number.isFinite(p) && p >= 0 && p <= 100)) throw new Error('Цена должна быть неотрицательной, скидки — от 0 до 100 %.');
    let result = price;
    for (const percent of percents) result *= 1 - percent / 100;
    return result;
  }
  byId('form').addEventListener('submit', event => {
    event.preventDefault();
    const price = number('price');
    const raw = byId('discounts').value.trim();
    const discounts = raw === '' ? [] : raw.split(',').map(p => p.trim() === '' ? NaN : Number(p));
    try { const result = applyDiscount(price, ...discounts); show(`Итог: ${fmt(result)} ₽\nЭкономия: ${fmt(price - result)} ₽`); }
    catch (error) { show(error.message, true); }
  });
  const cases = [[1000,10,20],[2500,15,5,10],[500,0],[900,100],[1200]];
  const lines = cases.map(([price,...discounts]) => `${price} ₽; ${discounts.join('%, ')}${discounts.length ? '%' : 'без скидки'} → ${fmt(applyDiscount(price,...discounts))} ₽`);
  byId('examples').textContent = lines.join('\n');
  console.log(lines.join('\n'));
  console.assert(applyDiscount(1000,10,20) === 720);
})();
