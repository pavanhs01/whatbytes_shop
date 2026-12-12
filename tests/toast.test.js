import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createToast, MAX_TOASTS, pushToast, removeToast } from '../lib/toast.js';

test('createToast gives every toast a unique id and keeps its message', () => {
  const a = createToast('Added A');
  const b = createToast('Added B');
  assert.notEqual(a.id, b.id);
  assert.equal(a.message, 'Added A');
});

test('pushToast keeps only the most recent toasts', () => {
  let list = [];
  for (let i = 0; i < MAX_TOASTS + 2; i++) list = pushToast(list, createToast(`msg ${i}`));
  assert.equal(list.length, MAX_TOASTS);
  assert.equal(list[list.length - 1].message, `msg ${MAX_TOASTS + 1}`);
});

test('removeToast removes only the matching toast', () => {
  const a = createToast('a');
  const b = createToast('b');
  assert.deepEqual(removeToast([a, b], a.id), [b]);
});
