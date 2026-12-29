export interface Item {
  name: string;
  price: number;
  quantity: number;
}

export function addItem(items: Item[], name: string, price: number): Item[] {
  const existing = items.find((item) => item.name === name);
  if (existing) {
    return items.map((item) =>
      item === existing ? { ...item, quantity: item.quantity + 1 } : item,
    );
  }
  return [...items, { name, price, quantity: 1 }];
}

export function totalPrice(items: Item[]): number {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}
