import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  hashPassword,
  initialsOf,
  MIN_PASSWORD,
  normalizeEmail,
  validateProfile,
  validateRegister,
  validateSignIn,
} from '../lib/auth.js';

const goodProfile = { name: 'Asha Rao', phone: '+91 98450 12345', address: '12 MG Road', city: 'Mysuru', postalCode: '570001' };

test('normalizeEmail trims and lowercases', () => {
  assert.equal(normalizeEmail('  Asha@Example.COM '), 'asha@example.com');
  assert.equal(normalizeEmail(undefined), '');
});

test('a valid registration has no errors', () => {
  assert.deepEqual(validateRegister({ name: 'Asha', email: 'a@b.co', password: 'longenough', confirm: 'longenough' }), {});
});

test('registration rejects short names, bad emails, short passwords and mismatched confirmation', () => {
  const errors = validateRegister({ name: 'A', email: 'nope', password: 'short', confirm: 'different' });
  assert.ok(errors.name && errors.email && errors.password && errors.confirm);
  assert.equal(validateRegister({ name: 'Asha', email: 'a@b.co', password: 'x'.repeat(MIN_PASSWORD), confirm: 'x'.repeat(MIN_PASSWORD) }).password, undefined);
});

test('sign-in needs a valid email and a non-empty password', () => {
  assert.deepEqual(validateSignIn({ email: 'a@b.co', password: 'pw' }), {});
  const errors = validateSignIn({ email: 'bad', password: '' });
  assert.ok(errors.email && errors.password);
});

test('profile validation accepts a complete profile and an empty optional phone', () => {
  assert.deepEqual(validateProfile(goodProfile), {});
  assert.deepEqual(validateProfile({ ...goodProfile, phone: '' }), {});
});

test('profile validation rejects a bad phone number and a bad postal code', () => {
  assert.ok(validateProfile({ ...goodProfile, phone: '12ab' }).phone);
  assert.ok(validateProfile({ ...goodProfile, postalCode: '123' }).postalCode);
});

test('hashPassword is deterministic, depends on the email and the password, and ignores email case', async () => {
  const a = await hashPassword('a@b.co', 'secret123');
  assert.equal(a, await hashPassword('A@B.co', 'secret123'));
  assert.notEqual(a, await hashPassword('a@b.co', 'secret124'));
  assert.notEqual(a, await hashPassword('c@d.co', 'secret123'));
  assert.match(a, /^[0-9a-f]{64}$/);
  assert.notEqual(a, 'secret123');
});

test('initialsOf takes up to two initials from the name', () => {
  assert.equal(initialsOf('Asha Rao'), 'AR');
  assert.equal(initialsOf('madonna'), 'M');
  assert.equal(initialsOf('  Mary Jane Watson '), 'MJ');
  assert.equal(initialsOf(''), '?');
});
