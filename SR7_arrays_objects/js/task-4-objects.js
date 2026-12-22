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
