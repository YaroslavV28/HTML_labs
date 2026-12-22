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
  const UNITS = {
    length: {mm: 0.001, cm: 0.01, m: 1, km: 1000},
    mass: {mg: 0.000001, g: 0.001, kg: 1, t: 1000},
    time: {s: 1, min: 60, h: 3600, day: 86400}
  };
  const LABELS = {mm:'мм', cm:'см', m:'м', km:'км', mg:'мг', g:'г', kg:'кг', t:'т', s:'с', min:'мин', h:'ч', day:'сутки'};
  function convert(value, from, to, category) {
    const units = Object.hasOwn(UNITS, category) ? UNITS[category] : null;
    if (!units || !Object.hasOwn(units, from) || !Object.hasOwn(units, to)) throw new Error('Несовместимые единицы измерения.');
    if (!Number.isFinite(value) || value < 0) throw new Error('Введите неотрицательное число.');
    const result = value * units[from] / units[to];
    if (!Number.isFinite(result)) throw new Error('Число слишком велико.');
    return result;
  }
  function updateUnits() {
    const keys = Object.keys(UNITS[byId('category').value]);
    for (const id of ['from','to']) {
      byId(id).replaceChildren(...keys.map(key => new Option(LABELS[key], key)));
    }
    byId('from').value = keys[2];
    byId('to').value = keys[0];
  }
  byId('category').addEventListener('change', updateUnits);
  byId('form').addEventListener('submit', event => {
    event.preventDefault();
    const value = number('value'), from = byId('from').value, to = byId('to').value;
    try { show(`${fmt(value)} ${LABELS[from]} = ${fmt(convert(value, from, to, byId('category').value))} ${LABELS[to]}`); }
    catch (error) { show(error.message, true); }
  });
  updateUnits();
  console.assert(convert(2,'km','m','length') === 2000);
  console.assert(convert(1,'h','min','time') === 60);
  console.assert(convert(1,'kg','g','mass') === 1000);
  try { convert(1,'kg','m','length'); } catch (error) { console.log('Тест несовместимости: ' + error.message); }
})();
