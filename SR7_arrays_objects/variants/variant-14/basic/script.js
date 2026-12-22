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
  const students = [{name:'Анна',grade:4.8},{name:'Иван',grade:4.2},{name:'Мария',grade:5},{name:'Павел',grade:3.9},{name:'Ольга',grade:4.5}];
  const snapshot = JSON.stringify(students);
  students.forEach(student => {
    const card = document.createElement('article');
    card.className = 'card';
    card.textContent = `${student.name} — ${student.grade}`;
    byId('students').append(card);
  });
  function render() {
    const limit = number('limit');
    if (!Number.isFinite(limit) || limit < 1 || limit > 5) {show('Введите балл от 1 до 5.',true);return;}
    const selected = students.filter(student => student.grade >= limit);
    show(`Отобрано: ${selected.length} из ${students.length}\n${selected.map(s => `${s.name} — ${s.grade}`).join('\n') || 'Нет подходящих студентов'}\nИсходные данные сохранены: ${snapshot === JSON.stringify(students) ? 'да' : 'нет'}`);
    console.table(selected);
  }
  byId('form').addEventListener('submit',event => {event.preventDefault();render();});
  render();
})();
