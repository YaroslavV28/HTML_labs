# Самостоятельная работа №7. Работа с массивами и объектами

Северо-Кавказский федеральный университет, Институт перспективной инженерии, Департамент цифровых, робототехнических систем и электроники.  
Дисциплина: разработка веб-интерфейсов (учебный практикум).  
Студент: Сафонов Ярослав Витальевич  
Группа: ПИЖ-б-о-26-2  
Преподаватель: Альбекова Замира Мухамедалиевна  
Вариант: 14, все уровни и общий пример  
Ставрополь, 2026 г.  
Репозиторий: https://github.com/YaroslavV28/HTML_labs

## 1. Цель работы

Научиться представлять данные массивами и объектами. Освоить методы изменения и перебора массивов, работу со свойствами и методами объектов, вложенность и преобразования без мутации исходных данных.

## 2. Вариант и постановка задачи

Общий пример — каталог и корзина интернет-магазина; репродуктивный №14 — студенты с оценкой ≥ 4,5; продуктивный №29 (14-й в списке) — объект частот слов; творческий №44 (14-й в списке) — Кинопоиск-мини, отбор по нескольким жанрам, средний рейтинг, топ-3 по году. Исходные данные не изменяются.

## 3. Краткие теоретические сведения

Массив — индексируемая коллекция с length. Литерал [] удобен для создания, new Array(n) с одним числовым аргументом задаёт длину. push/pop/unshift/shift/splice мутируют массив; concat создаёт новый. forEach служит для действий, map преобразует значения, filter отбирает элементы. reduce накапливает результат. Объект состоит из ключей и значений; свойства могут быть массивами и вложенными объектами. Доступ через точку или скобки, деструктуризация извлекает поля. Обычный метод может обращаться к своему объекту через this. При копировании ссылки данные остаются общими, spread создаёт только поверхностную копию. Сортировку исходных данных творческого задания выполняем только на копии.

## 4. Ход выполнения и ключевой код

### 1. `task-1-arrays`

Первый пункт начинается с создания массива названий четырёх товаров при помощи литерала. Каждое название является строкой. Индекс первого элемента равен нулю, поэтому выражение products[0] извлекает клавиатуру. Последний индекс вычисляется через length - 1, благодаря чему программа остаётся корректной при изменении длины списка. Дополнительно демонстрируется обращение к индексу десять, которого в данном массиве нет. Результат undefined выводится как обычная строка. Эта проверка помогает понять, что выход за границы массива не обязательно приводит к исключению, однако дальнейшее обращение к свойствам такого значения вызовет ошибку. Для вывода используется textContent, а не HTML из строк, поэтому название товара не интерпретируется как разметка. Функция show формирует единый вид результата и отправляет тот же текст в консоль. Выбор литерала вместо конструктора Array делает количество элементов очевидным и исключает неоднозначность случая new Array(4), когда получается массив с пустыми ячейками. Исходный каталог не изменяется в ходе этой демонстрации.

Файл: `js/task-1-arrays.js` (полный листинг, строки 1–18).

```js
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
```

### 2. `task-2-methods`

Для второго пункта используется массив items с четырьмя строками. Функция step получает название метода и callback, сохраняет строковое представление массива до операции, вызывает callback и сохраняет состояние после. Таким образом один и тот же алгоритм вывода подходит для всех шести методов. push добавляет USB-хаб в конец и возвращает новую длину. pop удаляет добавленный элемент и возвращает его название. unshift помещает мышь в начало, shift удаляет первый элемент. Вызов splice с индексом три и количеством удаления один заменяет кабель на USB-хаб, а возвращённый массив содержит удалённую позицию. concat создаёт объединение с колонками и мышью, но не меняет items. Для него строки до и после совпадают; новый массив виден в поле «Возврат». Это демонстрирует отличие мутации от создания новой коллекции. Перед вызовом каждого метода сохраняется текст, а не ссылка на массив, поэтому последующие операции не меняют ранее записанные результаты. Такой подход позволяет последовательно показать изменения и облегчает отладку. Все результаты доступны на странице и в консоли.

Файл: `js/task-2-methods.js` (полный листинг, строки 1–30).

```js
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
```

### 3. `task-3-iteration`

В третьем пункте вместо строк используются объекты с полями title и price. Пользователь задаёт предельную цену и размер скидки. До преобразования проверяются конечность числовых значений, неотрицательный лимит и диапазон скидки. filter оставляет только товары, стоимость которых строго меньше заданной границы. Затем map строит новые объекты, копируя свойства через spread и добавляя поле finalPrice. Поскольку spread применяется к каждому объекту, цены исходных товаров не переписываются. Math.round округляет результат до целого рубля. forEach используется именно для действия: добавляет строку в массив сообщений, который затем объединяется через join. В консоли выводится таблица, удобная для сравнения исходной и окончательной цены. Для проверки отсутствия мутации до обработки записывается JSON-представление products, после обработки оно сравнивается с новым представлением. Если фильтр ничего не нашёл, вместо пустого блока появляется понятная надпись. При лимите 2000 и скидке 10 процентов подходят коврик, USB-хаб и мышь. Обработка повторяется при каждой отправке формы без перезагрузки.

Файл: `js/task-3-iteration.js` (полный листинг, строки 1–30).

```js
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
```

### 4. `task-4-objects`

Четвёртый пункт объединяет методы массива и объектную структуру в учебном интернет-магазине. Сначала массив товаров пополняется USB-хабом и мышью, затем кабель находится через findIndex и удаляется splice только если индекс не равен минус единице. Это предотвращает ошибочное удаление последней позиции при отсутствии товара. Подборка бюджетных товаров строится цепочкой filter и map и выводится в консоль. Объект cart имеет вложенный объект owner и массив items. Метод add получает товар и количество, копирует свойства товара и сохраняет отдельную позицию. Метод total использует reduce с начальным значением ноль, поэтому пустая корзина даёт нулевую сумму. applyDiscount вызывает total через this и возвращает цену после скидки. В исходном состоянии корзина содержит два коврика и один монитор; сумма равна 26080 рублей, скидка 15 процентов даёт 22168 рублей. console.assert проверяет исходную сумму. В отличие от фиксированного примера в методичке, выбор товара привязан к идентификатору, поэтому перестановка элементов каталога не нарушает выбор. Пользователь может очистить корзину, изменить скидку, добавить новую позицию. Количество проверяется как целое число в диапазоне от одного до тысячи.

Файл: `js/task-4-objects.js` (полный листинг, строки 1–50).

```js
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
  const products = [{id:1,title:'Клавиатура',price:7900},{id:2,title:'Коврик',price:590},{id:3,title:'Монитор',price:24900},{id:4,title:'Кабель USB-C',price:350}];
  products.push({id:5,title:'USB-хаб',price:1290});
  products.unshift({id:0,title:'Мышь',price:1500});
  const index = products.findIndex(item => item.id === 4);
  if (index !== -1) products.splice(index, 1);
  const budget = products.filter(item => item.price < 2000).map(item => ({...item,finalPrice:Math.round(item.price*0.9)}));
  console.table(budget);
  const cart = {
    owner: {name:'Учебный покупатель'}, items: [],
    add(product, qty = 1) { this.items.push({...product,qty}); return this.items.length; },
    total() { return this.items.reduce((sum,item) => sum + item.price * item.qty,0); },
    applyDiscount(percent) { return this.total() * (1 - percent/100); }
  };
  cart.add(products.find(p => p.id === 2),2);
  cart.add(products.find(p => p.id === 3));
  console.assert(cart.total() === 26080);
  function render() {
    const discount = number('discount');
    if (!Number.isFinite(discount) || discount < 0 || discount > 100) {show('Скидка должна быть от 0 до 100.',true);return;}
    show(`${cart.owner.name}\n${cart.items.map(p => `${p.title} × ${p.qty} = ${fmt(p.price*p.qty)} ₽`).join('\n') || 'Корзина пуста'}\nСумма: ${fmt(cart.total())} ₽\nСо скидкой: ${fmt(cart.applyDiscount(discount))} ₽`);
    console.table(cart.items);
  }
  byId('form').addEventListener('submit',event => {
    event.preventDefault();
    const qty = number('qty'), discount = number('discount');
    if (!Number.isSafeInteger(qty) || qty < 1 || qty > 1000 || !Number.isFinite(discount) || discount < 0 || discount > 100) {show('Количество: целое от 1 до 1000; скидка: 0–100.',true);return;}
    const ids = [1,2,3];
    const product = products.find(p => p.id === ids[Number(byId('product').value)]);
    if (!product) {show('Товар не найден.',true);return;}
    cart.add(product,qty);render();
  });
  byId('clear').addEventListener('click',() => {cart.items.length=0;render();});
  byId('discount').addEventListener('change',render);
  render();
})();
```

### 5. `basic`

Индивидуальный репродуктивный пункт 14 использует массив students. Каждый объект содержит имя и средний балл. Сначала forEach создаёт карточки исходного списка с помощью document.createElement, затем filter формирует подборку по условию student.grade >= limit. Начальная граница соответствует условию варианта — 4,5. Она доступна для изменения, чтобы показать работу алгоритма на других значениях. В частности, студент с оценкой ровно 4,5 попадает в подборку, поскольку сравнение нестрогое. При границе 4,5 выбраны Анна, Мария и Ольга; при границе 5 остаётся Мария. Значения за пределами допустимой шкалы от 1 до 5 обрабатываются как ошибка. В выводе присутствуют количество отобранных студентов, их имена и проверка сохранности исходного массива. Значения являются учебными и не относятся к реальным студентам. Алгоритм не сортирует и не редактирует исходные записи: filter возвращает новый массив, а значения его объектов в дальнейшем только читаются.

Файл: `variants/variant-14/basic/script.js` (полный листинг, строки 1–33).

```js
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
```

### 6. `medium`

Индивидуальный продуктивный пункт 29 реализует словарь частот. Исходные данные вводятся в многострочное поле: каждая строка превращается в элемент массива через split. В функции countWords создаётся объект без прототипа при помощи Object.create(null). Это удобно для словаря, потому что имена слов не конфликтуют с унаследованными ключами, например constructor. Каждый элемент массива приводится к нижнему регистру, после чего регулярное выражение выбирает последовательности букв и цифр. Оно поддерживает кириллицу через классы Unicode. Пустые строки не создают ложных слов: при отсутствии совпадений используется пустой массив. Для каждого слова прежнее значение счётчика увеличивается на один; если ключ не существовал, используется ноль. Object.entries преобразует словарь в массив пар, который сортируется по частоте и алфавиту. Результаты представлены на странице и в console.table. В исходном примере слово «массив» встречается трижды, «объект» дважды, «функция» один раз. Проверка смешанного регистра показывает, что «Тест» и «тест» учитываются как одно слово.

Файл: `variants/variant-14/medium/script.js` (полный листинг, строки 1–33).

```js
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
```

### 7. `advanced`

Индивидуальный проектный пункт 44 моделирует каталог фильмов как массив объектов, где genres является вложенным массивом. Числовые рейтинги используются как условные учебные значения, а не как текущие данные сервиса. В объекте catalog объединены три метода. byGenres получает массив выбранных жанров и вызывает filter; вложенный every проверяет, что фильм содержит каждый выбранный жанр. При отсутствии выбранных жанров every возвращает true, поэтому отображается весь каталог. averageRating применяет reduce с начальным значением ноль, делит сумму на количество записей и возвращает null для пустой подборки, чтобы избежать деления на ноль. newest сначала создаёт копию массива с помощью spread, затем сортирует копию по убыванию года и выбирает первые три записи через slice. Мутирующий sort применяется только к копии, поэтому исходный порядок не меняется. При выборе драмы и фантастики находятся четыре фильма; при выборе дополнительных приключений список сокращается. Карточки строятся через DOM и textContent, а результаты фильтра отображаются отдельно. Снимок исходных данных в JSON используется для проверки, что поиск, среднее значение и сортировка не изменили исходные объекты. Вывод среднего рейтинга по подборке и по всему каталогу позволяет сравнивать результаты, не смешивая две величины. В верхней части страницы форма обеспечивает повторный выбор жанров, нижняя часть сохраняет исходные данные для визуального контроля. При подготовке интерфейса использовано отдельное состояние формы, а не изменение каталога при каждом выборе. Значения читаются только из отмеченных полей. После обработки событие отправки отменяется, и браузер остаётся на той же странице. Если сочетание жанров не соответствует ни одной записи, программа показывает нулевое количество и тире вместо рейтинга. Такой результат является корректным граничным случаем, а не ошибкой программы. Отдельная сортировка по году не зависит от текущей подборки: это специально указано в заголовке топа. Метод принимает параметр количества с начальным значением три, поэтому его можно повторно использовать для других размеров подборки.

Файл: `variants/variant-14/advanced/script.js` (полный листинг, строки 1–48).

```js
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
```

При проверке проекта важно разделять состояние интерфейса и состояние модели. Все формы работают только с локальными данными, а повторная отправка не требует повторного подключения внешних файлов. Список карточек остаётся читаемым на узком экране благодаря гибкой сетке. Результат выводится в отдельный блок с переносом длинных строк. Для анализа ошибок предусмотрен дополнительный вывод в консоль: он помогает сопоставить вычисленные значения с исходными объектами. В учебной реализации не требуется сервер или база данных, поскольку цель состоит именно в освоении методов коллекций.

**Структура:** четыре общих пункта размещены в `tasks/`, три индивидуальных уровня — в `variants/variant-14/` с отдельными `script.js`. Общая внешняя таблица `css/style.css` подключается относительным путём без дублирования.

## 5. Скриншоты

Снимки сделаны в Chromium при загрузке содержимого исходных файлов напрямую: переходы на file:// и localhost в среде проверки заблокированы. Это не снимки с компьютера студента.

![task-1-arrays](report/screenshots/task-1-arrays.png)

![task-2-methods](report/screenshots/task-2-methods.png)

![task-3-iteration](report/screenshots/task-3-iteration.png)

![task-4-objects](report/screenshots/task-4-objects.png)

![variant-14-advanced](report/screenshots/variant-14-advanced.png)

![variant-14-basic](report/screenshots/variant-14-basic.png)

![variant-14-medium](report/screenshots/variant-14-medium.png)

## 6. Результаты и вывод

Проверены фильтр отличников, подсчёт слов, поиск по жанрам и добавление товара в корзину. Синтаксис JS проверен Node.js; браузерные сценарии выполнялись без ошибок консоли. Наиболее полезны filter, map и reduce, поскольку они позволяют отделить отбор, преобразование и агрегацию. В проектном задании исходный массив сохранён.

Проверены ширины 1366, 400 и 320 px без горизонтального переполнения. Официальный валидатор W3C не запускался. История Git, тег и публикация пока не подтверждены.

## 7. Ответы на контрольные вопросы

1. **push/unshift и pop/shift** — push добавляет в конец, unshift — в начало, оба возвращают длину. pop удаляет последний, shift — первый, возвращают удалённое значение или undefined.

2. **Мутация массива** — push и splice меняют исходный массив; concat, map и filter возвращают новые массивы (копии поверхностные).

3. **Несуществующий индекс** — Возвращает undefined. Если затем обращаться к свойствам undefined или считать его числом, возможны ошибка или NaN.

4. **forEach и map** — forEach выполняет побочные эффекты, например добавляет DOM-элементы, и возвращает undefined. map возвращает новый массив результатов.

5. **Пустой filter** — Возвращает пустой массив [].

6. **Аргументы forEach** — Текущее значение, индекс, исходный массив.

7. **Массив и объект** — Оба являются объектами; массив имеет индексную структуру и length, проверяется Array.isArray().

8. **Добавление и удаление свойства** — obj.key = value или obj[key] = value; delete obj.key удаляет собственное свойство.

9. **this** — В обычном методе this зависит от способа вызова; при obj.method() обычно равен obj.

10. **Вложенный объект** — Например university.faculty.department.teacher; при возможном отсутствии свойства можно использовать ?. .

11. **Собственные свойства** — Object.keys() возвращает собственные перечисляемые строковые ключи. for...in включает унаследованные; Object.hasOwn() помогает их исключить.

12. **const и push** — const запрещает переприсваивание ссылки, но изменение содержимого массива допустимо.

13. **Присваивание объекта** — const b = a копирует ссылку. {...a} — поверхностная копия; structuredClone(a) — глубокая для поддерживаемых структур данных.

14. **concat трёх массивов** — a.concat(b, c) возвращает новый массив, исходные не изменяются.

15. **Последний элемент** — arr[arr.length - 1] или arr.at(-1), для пустого массива — undefined.

## 8. Список источников

1. MDN — Array — https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array
2. MDN — Working with objects — https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects
3. MDN — Array.prototype.filter — https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter
4. ECMAScript Language Specification — https://tc39.es/ecma262/
5. MDN — structuredClone — https://developer.mozilla.org/en-US/docs/Web/API/Window/structuredClone

Ссылки приведены для самостоятельной проверки и изучения; фактическое посещение в текущей среде не проверялось.

## 9. Инструкция по запуску

Открыть `index.html` двойным щелчком в современном браузере. Внешние CSS и JS используют относительные пути. npm и интернет не нужны. Для отчёта рекомендуется сделать снимки результата и консоли F12.

## 10. Git

Не менее пяти осмысленных коммитов (Conventional Commits); индивидуальные задания в отдельной ветке с последующим merge, тег v1.0 на коммите сдачи. При использовании общего репозитория следует согласовать уникальное имя тега и путь, чтобы не перезаписывать тег другой работы.
