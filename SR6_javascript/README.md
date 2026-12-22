# Самостоятельная работа №6. JavaScript. Переменные, типы, функции

Северо-Кавказский федеральный университет, Институт перспективной инженерии, Департамент цифровых, робототехнических систем и электроники.  
Дисциплина: разработка веб-интерфейсов (учебный практикум).  
Студент: Сафонов Ярослав Витальевич  
Группа: ПИЖ-б-о-26-2  
Преподаватель: Альбекова Замира Мухамедалиевна  
Вариант: 14, все уровни и общий пример  
Ставрополь, 2026 г.  
Репозиторий: https://github.com/YaroslavV28/HTML_labs

## 1. Цель работы

Освоить базовый синтаксис JavaScript, объявление переменных, типы и преобразования данных, условия, циклы, три способа объявления функций и отладку через консоль браузера. Научиться подключать внешний скрипт к HTML и проверять ввод.

## 2. Вариант и постановка задачи

Общий пример — калькулятор площадей; базовый №14 — проверка существования треугольника; средний №14 — applyDiscount(price, ...percents), последовательные скидки; продвинутый №14 — convert(value, from, to, category), перевод единиц длины, массы, времени.

## 3. Краткие теоретические сведения

JavaScript отвечает за поведение страницы. Внешний файл подключается с defer; строгий режим помогает обнаруживать ошибки. const используется для неизменяемых привязок, let для переприсваивания, var показан локально для сравнения. Тип значения определяется динамически. Условные конструкции выбирают ветвь, циклы повторяют операции, функции выделяют переиспользуемую логику. Проверка конечности и пустого ввода должна предшествовать расчёту.

## 4. Ход выполнения и ключевой код

### 1. `task-1-area`

Форма позволяет выбрать прямоугольник, круг или треугольник. Параметр B отключается для круга. Для треугольника A и B обозначают основание и высоту. Числа читаются из полей, пустые строки преобразуются в NaN. Проверка Number.isFinite и положительности выполняется до расчёта. switch выбирает функцию, а счётчик операций меняется только при успешном результате. Проверено: 10 × 5 = 50; круг радиуса 3 ≈ 28,274334; отрицательное значение отклоняется.

Файл: `js/task-1-area.js` (полный листинг, строки 1–51).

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
  const PI = Math.PI;
  let operationsCount = 0;
  let lastResult = null;
  const areaRect = function (a, b) { return a * b; };
  const areaCircle = r => PI * r ** 2;
  const areaTriangle = (a, b) => a * b / 2;
  function calculateArea(figure, a, b) {
    switch (figure) {
      case 'rect': return areaRect(a, b);
      case 'circle': return areaCircle(a);
      case 'triangle': return areaTriangle(a, b);
      default: return null;
    }
  }
  function handleSubmit(event) {
    event.preventDefault();
    const figure = byId('figure').value;
    const a = number('a');
    const b = number('b');
    if (!Number.isFinite(a) || a <= 0 || (figure !== 'circle' && (!Number.isFinite(b) || b <= 0))) {
      show('Введите положительные числовые параметры.', true);
      return;
    }
    const area = calculateArea(figure, a, b);
    if (area === null || !Number.isFinite(area)) { show('Расчёт невозможен.', true); return; }
    lastResult = area;
    operationsCount++;
    show(`Площадь: ${fmt(lastResult)} кв. ед.\nРасчёт № ${operationsCount}`);
  }
  byId('figure').addEventListener('change', () => { byId('b').disabled = byId('figure').value === 'circle'; });
  byId('form').addEventListener('submit', handleSubmit);
  const rows = [];
  for (let r = 1; r <= 10; r++) rows.push({radius: r, area: Number(areaCircle(r).toFixed(2))});
  byId('circle-table').textContent = rows.map(row => `${row.radius} → ${row.area}`).join('\n');
  console.table(rows);
})();
```

### 2. `task-2-types`

var используется только внутри IIFE как пример старого объявления. let меняется, const хранит массив значений. typeof демонстрирует строку, число, логический тип, null и undefined. Явное Number устраняет конкатенацию. Вывод дублируется в консоль.

Файл: `js/task-2-types.js` (полный листинг, строки 1–23).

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
  var legacy = 'var';
  let count = 1;
  count += 2;
  const values = [legacy, count, true, null, undefined];
  const rows = values.map(value => `${String(value)} → ${typeof value}`);
  rows.push(`Number('5') + 2 = ${Number('5') + 2}`, `'5' + 2 = ${'5' + 2}`, `Boolean('0') = ${Boolean('0')}`);
  show(rows.join('\n'));
})();
```

### 3. `task-3-loops`

Цикл for суммирует нечётные числа от 1 до 10. continue пропускает чётные. while формирует обратный отсчёт. switch объединяет выходные дни. Результат: сумма 25, последовательность 3, 2, 1.

Файл: `js/task-3-loops.js` (полный листинг, строки 1–28).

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
  let sum = 0;
  for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) continue;
    sum += i;
  }
  let i = 3;
  const countdown = [];
  while (i > 0) { countdown.push(i); i--; }
  const day = 6;
  let label;
  switch (day) { case 6: case 7: label = 'Выходной'; break; default: label = 'Рабочий день'; }
  show(`Сумма нечётных: ${sum}\nОбратный отсчёт: ${countdown.join(', ')}\nДень ${day}: ${label}`);
})();
```

### 4. `task-4-functions`

Declaration, expression и arrow возвращают значения. makeCounter создаёт замыкание, счётчик сохраняет состояние. Проверочные результаты: 16, 8, 5 и 1, 2, 3.

Файл: `js/task-4-functions.js` (полный листинг, строки 1–22).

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
  function square(n) { return n * n; }
  const double = function (n) { return n * 2; };
  const sum = (a, b) => a + b;
  function makeCounter() { let count = 0; return () => ++count; }
  const counter = makeCounter();
  show(`Declaration: square(4) = ${square(4)}\nExpression: double(4) = ${double(4)}\nArrow: sum(2, 3) = ${sum(2, 3)}\nЗамыкание: ${counter()}, ${counter()}, ${counter()}`);
})();
```

### 5. `basic`

Проверка положительности и конечности всех трёх сторон, затем три строгих неравенства через &&. Равенство суммы двух сторон третьей не является треугольником. Ввод 3, 4, 5 даёт положительный результат, 3, 4, 7 — отрицательный, пустая сторона — сообщение об ошибке.

Файл: `variants/variant-14/basic/script.js` (полный листинг, строки 1–34).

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
```

### 6. `medium`

Rest-параметры собирают любое количество скидок. Каждая скидка применяется к текущей цене, а не исходной. Пустая строка соответствует нулю скидок, лишний разделитель или процент вне 0–100 отклоняется. Проверено: 1000 с 10% и 20% = 720 рублей.

Файл: `variants/variant-14/medium/script.js` (полный листинг, строки 1–35).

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
```

### 7. `advanced`

Словарь коэффициентов использует базовые единицы м, кг, с. При смене категории списки единиц перестраиваются. convert проверяет наличие ключей и принадлежность единиц одной категории, затем умножает на коэффициент исходной единицы и делит на коэффициент целевой. Проверено: 2 км = 2000 м; 2 ч = 120 мин; несовместимость отклоняется.

Файл: `variants/variant-14/advanced/script.js` (полный листинг, строки 1–50).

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
```

## 5. Скриншоты

Снимки сделаны в Chromium при загрузке содержимого исходных файлов напрямую: переходы на file:// и localhost в среде проверки заблокированы. Это не снимки с компьютера студента.

![task-1-area](report/screenshots/task-1-area.png)

![task-2-types](report/screenshots/task-2-types.png)

![task-3-loops](report/screenshots/task-3-loops.png)

![task-4-functions](report/screenshots/task-4-functions.png)

![variant-14-advanced](report/screenshots/variant-14-advanced.png)

![variant-14-basic](report/screenshots/variant-14-basic.png)

![variant-14-medium](report/screenshots/variant-14-medium.png)

## 6. Результаты и вывод

Проверены калькулятор площадей, существование треугольника, последовательные скидки и конвертация. Синтаксис JS проверен Node.js; браузерные сценарии выполнялись без ошибок консоли. Освоены переменные, функции, ветвления, циклы, преобразования типов и проверка ввода.

Проверены ширины 1366, 400 и 320 px без горизонтального переполнения. Официальный валидатор W3C не запускался. История Git, тег и публикация пока не подтверждены.

## 7. Ответы на контрольные вопросы

1. **var, let, const и hoisting** — var имеет функциональную область видимости и инициализируется undefined при поднятии; let и const имеют блочную область и TDZ. const запрещает переприсваивание.

2. **Почему const не делает объект неизменяемым?** — const защищает привязку, а не свойства. Object.freeze() замораживает верхний уровень, для вложенных объектов нужна глубокая заморозка.

3. **Что такое TDZ?** — Интервал от начала области видимости до выполнения объявления let/const. Чтение переменной в этот интервал вызывает ReferenceError.

4. **Примитивы и typeof null** — string, number, boolean, undefined, null, bigint, symbol. typeof null равен object по исторической причине.

5. **null и undefined** — null обозначает намеренно отсутствующее значение; undefined появляется при отсутствии инициализации, свойства или возвращаемого значения.

6. **Динамическая типизация** — Тип принадлежит значению и определяется во время выполнения; переменная может хранить разные типы. В статически типизированных языках типы проверяются заранее.

7. **== и ===** — == может приводить типы: "5" == 5 истинно; "5" === 5 ложно. === сравнивает без такого приведения.

8. **Falsy** — false, 0, -0, 0n, пустая строка, null, undefined, NaN. Непустая строка "0" истинна, число 0 ложно.

9. **Проверка числа** — Для конечного числа Number.isFinite(value). После явного Number(raw) также проверяется пустой ввод. isNaN("abc") приводит к NaN, Number.isNaN("abc") не приводит тип и возвращает false.

10. **switch и if** — switch сравнивает одно выражение со значениями case строго; if проверяет произвольные условия. Без break выполнение продолжится в следующем case, что полезно при группировке вариантов.

11. **for...of и for...in** — for...of перебирает значения итерируемого объекта; for...in перечисляет строковые ключи, в том числе унаследованные. Для массива for...in выдаёт индексы как строки и может включить дополнительные свойства.

12. **break и continue** — break прекращает цикл; continue пропускает текущую итерацию. Например, при суммировании нечётных continue пропускает чётные, break ошибочно остановит весь расчёт.

13. **Три формы функции** — Function declaration доступна до объявления; expression присваивает функцию переменной; arrow имеет лексический this и не является конструктором.

14. **this в arrow** — Берётся из внешнего окружения, а не объекта вызова; обычный метод с this лучше объявить обычной функцией.

15. **Замыкание** — Функция сохраняет доступ к лексическому окружению. Возвращаемая makeCounter стрелочная функция меняет одну и ту же переменную count между вызовами.

16. **return** — Без return результат undefined; после выполненного return дальнейшие инструкции функции не выполняются.

17. **map, forEach, reduce** — map возвращает массив преобразованных значений, forEach выполняет действие и возвращает undefined, reduce сворачивает массив в одно значение.

18. **Функции высшего порядка** — Принимают или возвращают функции. Например filter принимает callback, определяющий, какие элементы сохраняются.

19. **preventDefault** — Отменяет стандартную отправку формы и перезагрузку, позволяя обработать ввод в JavaScript.

20. **Шаблонные строки** — Обратные кавычки поддерживают интерполяцию ${expression} и многострочный текст.

## 8. Список источников

1. MDN — JavaScript Guide — https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide
2. MDN — Functions — https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions
3. MDN — Number.isFinite — https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isFinite
4. ECMAScript Language Specification — https://tc39.es/ecma262/
5. WHATWG — HTML Standard — https://html.spec.whatwg.org/

Ссылки приведены для самостоятельной проверки и изучения; фактическое посещение в текущей среде не проверялось.

## 9. Инструкция по запуску

Открыть `index.html` двойным щелчком в современном браузере. Внешние CSS и JS используют относительные пути. npm и интернет не нужны. Для отчёта рекомендуется сделать снимки результата и консоли F12.

## 10. Git

Не менее пяти осмысленных коммитов (Conventional Commits); индивидуальные задания в отдельной ветке с последующим merge, тег v1.0 на коммите сдачи. При использовании общего репозитория следует согласовать уникальное имя тега и путь, чтобы не перезаписывать тег другой работы.
