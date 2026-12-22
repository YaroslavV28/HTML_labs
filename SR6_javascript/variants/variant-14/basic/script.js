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
  var taskName = 'Проверка треугольника'; // var показан в локальной области функции
  const MIN_SIDE = 0;
  let checks = 0;
  function checkTriangle(a, b, c) {
    if (![a, b, c].every(n => Number.isFinite(n) && n > MIN_SIDE)) return null;
    if (a + b > c && a + c > b && b + c > a) return true;
    return false;
  }
  byId('form').addEventListener('submit', event => {
    event.preventDefault();
    const result = checkTriangle(number('a'), number('b'), number('c'));
    checks++;
    if (result === null) { show('Ошибка: стороны должны быть положительными числами.', true); return; }
    show(`${taskName}: ${result ? 'треугольник возможен' : 'треугольник невозможен'}.\nПроверка № ${checks}`);
  });
  console.assert(checkTriangle(3, 4, 5) === true);
  console.assert(checkTriangle(1, 2, 3) === false);
  console.assert(checkTriangle(-1, 2, 3) === null);
})();
