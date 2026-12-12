import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cartReducer, isValidItem, MAX_QTY } from '../lib/cart.js';

test('add creates a new line with the given quantity', () => {
  const state = cartReducer([], { type: 'add', id: '1', quantity: 2 });
  assert.deepEqual(state, [{ id: '1', quantity: 2 }]);
});

test('adding an existing product merges quantities instead of duplicating the line', () => {
  let state = cartReducer([], { type: 'add', id: '3', quantity: 1 });
  state = cartReducer(state, { type: 'add', id: '3', quantity: 2 });
  assert.deepEqual(state, [{ id: '3', quantity: 3 }]);
});

test('quantities never exceed MAX_QTY when adding', () => {
  let state = cartReducer([], { type: 'add', id: '2', quantity: 8 });
  state = cartReducer(state, { type: 'add', id: '2', quantity: 8 });
  assert.equal(state[0].quantity, MAX_QTY);
});

test('update sets a new quantity and clamps it between 1 and MAX_QTY', () => {
  const start = [{ id: '4', quantity: 1 }];
  assert.equal(cartReducer(start, { type: 'update', id: '4', quantity: 5 })[0].quantity, 5);
  assert.equal(cartReducer(start, { type: 'update', id: '4', quantity: 0 })[0].quantity, 1);
  assert.equal(cartReducer(start, { type: 'update', id: '4', quantity: 99 })[0].quantity, MAX_QTY);
});

test('remove deletes only the matching line', () => {
  const start = [{ id: '1', quantity: 1 }, { id: '2', quantity: 2 }];
  assert.deepEqual(cartReducer(start, { type: 'remove', id: '1' }), [{ id: '2', quantity: 2 }]);
});

test('clear empties the cart and hydrate replaces it', () => {
  assert.deepEqual(cartReducer([{ id: '1', quantity: 1 }], { type: 'clear' }), []);
  assert.deepEqual(cartReducer([], { type: 'hydrate', items: [{ id: '5', quantity: 1 }] }), [{ id: '5', quantity: 1 }]);
});

test('isValidItem rejects corrupt or stale localStorage entries', () => {
  assert.ok(isValidItem({ id: '1', quantity: 2 }));
  assert.ok(!isValidItem({ id: '999', quantity: 1 }), 'unknown product');
  assert.ok(!isValidItem({ id: '1', quantity: 0 }), 'zero quantity');
  assert.ok(!isValidItem({ id: '1', quantity: MAX_QTY + 1 }), 'over max');
  assert.ok(!isValidItem({ id: 1, quantity: 1 }), 'numeric id');
  assert.ok(!isValidItem(null));
});
