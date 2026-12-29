import { totalPrice, type Item } from './list';

export function isOverBudget(items: Item[], budget: number): boolean {
  return totalPrice(items) > budget;
}
