import { expect, test } from 'vitest';
import { addItem, totalPrice } from './list';

test('adding the same item twice raises its quantity', () => {
  const once = addItem([], 'Milk', 60);
  const twice = addItem(once, 'Milk', 60);
  expect(twice).toEqual([{ name: 'Milk', price: 60, quantity: 2 }]);
});

test('total multiplies price by quantity', () => {
  const items = [
    { name: 'Milk', price: 60, quantity: 2 },
    { name: 'Bread', price: 45, quantity: 1 },
  ];
  expect(totalPrice(items)).toBe(165);
});
