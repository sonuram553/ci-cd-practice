import { total, type Item } from './list';

export function isOverBudget(items: Item[], budget: number): boolean {
  return total(items) > budget;
}
