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
  function countWords(lines) {
    const dictionary = Object.create(null);
    lines.forEach(line => {
      const words = line.toLocaleLowerCase('ru').match(/[\p{L}\p{N}]+/gu) || [];
      words.forEach(word => { dictionary[word] = (dictionary[word] || 0) + 1; });
    });
    return dictionary;
  }
  function render() {
    const lines = byId('words').value.split(/\r?\n/);
    const dictionary = countWords(lines);
    const entries = Object.entries(dictionary).sort((a,b) => b[1]-a[1] || a[0].localeCompare(b[0],'ru'));
    show(entries.length ? `Уникальных слов: ${entries.length}\n${entries.map(([word,count]) => `${word} — ${count}`).join('\n')}` : 'Введите хотя бы одно слово.');
    console.table(dictionary);
  }
  byId('form').addEventListener('submit',event => {event.preventDefault();render();});
  render();
})();
