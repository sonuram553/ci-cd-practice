import { addItem, totalPrice, type Item } from './list';

let items: Item[] = [];

const form = document.querySelector<HTMLFormElement>('#add')!;
const list = document.querySelector<HTMLUListElement>('#items')!;
const totalText = document.querySelector<HTMLElement>('#total')!;

function render() {
  list.replaceChildren(
    ...items.map((item) => {
      const li = document.createElement('li');
      li.textContent = `${item.name} × ${item.quantity}`;
      return li;
    }),
  );
  totalText.textContent = `₹${totalPrice(items)}`;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  items = addItem(items, String(data.get('name')), Number(data.get('price')));
  form.reset();
  render();
});

render();
