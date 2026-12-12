import { getProduct } from './products.js';

export const MAX_QTY = 10;

export const clampQty = (qty) => Math.min(MAX_QTY, Math.max(1, Math.floor(qty)));

/** True for a { id, quantity } entry that refers to a real product with a valid quantity. */
export function isValidItem(item) {
  return (
    Boolean(item) &&
    typeof item.id === 'string' &&
    Boolean(getProduct(item.id)) &&
    Number.isInteger(item.quantity) &&
    item.quantity >= 1 &&
    item.quantity <= MAX_QTY
  );
}

export function cartReducer(state, action) {
  switch (action.type) {
    case 'hydrate':
      return action.items;
    case 'add': {
      const exists = state.some((item) => item.id === action.id);
      if (exists) {
        return state.map((item) =>
          item.id === action.id ? { ...item, quantity: clampQty(item.quantity + action.quantity) } : item
        );
      }
      return [...state, { id: action.id, quantity: clampQty(action.quantity) }];
    }
    case 'update':
      return state.map((item) =>
        item.id === action.id ? { ...item, quantity: clampQty(action.quantity) } : item
      );
    case 'remove':
      return state.filter((item) => item.id !== action.id);
    case 'clear':
      return [];
    default:
      return state;
  }
}
