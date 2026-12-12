import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createOrderId, validateCheckout } from '../lib/checkout.js';

const valid = {
  name: 'Asha Rao',
  email: 'asha@example.com',
  address: '12 MG Road',
  city: 'Mysuru',
  postalCode: '570001',
  payment: 'cod',
};

test('a complete, correct form has no errors', () => {
  assert.deepEqual(validateCheckout(valid), {});
});

test('every required field reports an error when empty', () => {
  const errors = validateCheckout({});
  for (const field of ['name', 'email', 'address', 'city', 'postalCode', 'payment']) {
    assert.ok(errors[field], `expected an error for ${field}`);
  }
});

test('email must look like an address', () => {
  assert.ok(validateCheckout({ ...valid, email: 'not-an-email' }).email);
  assert.ok(validateCheckout({ ...valid, email: 'a@b' }).email);
});

test('postal code must be exactly six digits', () => {
  assert.ok(validateCheckout({ ...valid, postalCode: '5700' }).postalCode);
  assert.ok(validateCheckout({ ...valid, postalCode: '57000A' }).postalCode);
  assert.equal(validateCheckout({ ...valid, postalCode: ' 570001 ' }).postalCode, undefined);
});

test('payment must be one of the offered methods', () => {
  assert.ok(validateCheckout({ ...valid, payment: 'bitcoin' }).payment);
});

test('whitespace-only values are treated as empty', () => {
  const errors = validateCheckout({ ...valid, name: '   ' });
  assert.ok(errors.name);
});

test('createOrderId returns WB- followed by six characters from the allowed alphabet', () => {
  const id = createOrderId();
  assert.match(id, /^WB-[A-HJ-NP-Z2-9]{6}$/);
  assert.equal(createOrderId(() => 0), 'WB-AAAAAA');
});
