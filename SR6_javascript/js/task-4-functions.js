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
  function square(n) { return n * n; }
  const double = function (n) { return n * 2; };
  const sum = (a, b) => a + b;
  function makeCounter() { let count = 0; return () => ++count; }
  const counter = makeCounter();
  show(`Declaration: square(4) = ${square(4)}\nExpression: double(4) = ${double(4)}\nArrow: sum(2, 3) = ${sum(2, 3)}\nЗамыкание: ${counter()}, ${counter()}, ${counter()}`);
})();
