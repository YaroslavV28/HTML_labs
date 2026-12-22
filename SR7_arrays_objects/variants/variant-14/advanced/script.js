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
  const movies = [
    {title:'Интерстеллар',year:2014,rating:8.6,genres:['драма','фантастика','приключения']},
    {title:'Прибытие',year:2016,rating:7.9,genres:['драма','фантастика']},
    {title:'Марсианин',year:2015,rating:8,genres:['фантастика','приключения']},
    {title:'Дюна',year:2021,rating:8,genres:['драма','фантастика','приключения']},
    {title:'Дюна: Часть вторая',year:2024,rating:8.5,genres:['драма','фантастика','приключения']},
    {title:'Побег из Шоушенка',year:1994,rating:9.3,genres:['драма']}
  ]; // Учебные значения рейтингов, не актуальные данные сервиса.
  const snapshot = JSON.stringify(movies);
  const catalog = {
    movies,
    byGenres(genres) { return this.movies.filter(movie => genres.every(genre => movie.genres.includes(genre))); },
    averageRating(items = this.movies) { return items.length ? items.reduce((sum,movie) => sum+movie.rating,0)/items.length : null; },
    newest(count = 3) { return [...this.movies].sort((a,b) => b.year-a.year).slice(0,count); }
  };
  function line(m) { return `${m.title} (${m.year}) — ${m.rating}`; }
  movies.forEach(movie => {
    const card = document.createElement('article'); card.className='card';
    const heading=document.createElement('h3');heading.textContent=movie.title;
    const detail=document.createElement('p');detail.textContent=`${movie.year} · ${movie.rating} · ${movie.genres.join(', ')}`;
    card.append(heading,detail);byId('films').append(card);
  });
  byId('top').textContent = catalog.newest().map(line).join('\n');
  function render() {
    const genres = [...document.querySelectorAll('input[name="genre"]:checked')].map(input => input.value);
    const found = catalog.byGenres(genres);
    const average = catalog.averageRating(found);
    show(`Найдено: ${found.length}\n${found.map(line).join('\n') || 'Нет совпадений'}\nСредний рейтинг подборки: ${average === null ? '—' : average.toFixed(2)}\nСредний рейтинг каталога: ${catalog.averageRating().toFixed(2)}\nИсходный массив сохранён: ${snapshot === JSON.stringify(movies) ? 'да' : 'нет'}`);
    console.table(found);
  }
  byId('form').addEventListener('submit',event => {event.preventDefault();render();});
  render();
})();
