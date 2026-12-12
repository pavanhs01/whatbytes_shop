export const MIN_PASSWORD = 8;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const POSTAL_CODE_PATTERN = /^\d{6}$/;
const PHONE_PATTERN = /^\+?\d{10,13}$/;

export function normalizeEmail(value) {
  return String(value ?? '').trim().toLowerCase();
}

export function validateRegister({ name = '', email = '', password = '', confirm = '' }) {
  const errors = {};
  if (name.trim().length < 2) errors.name = 'Enter your full name.';
  if (!EMAIL_PATTERN.test(email.trim())) errors.email = 'Enter a valid email address.';
  if (password.length < MIN_PASSWORD) errors.password = `Use at least ${MIN_PASSWORD} characters.`;
  if (confirm !== password) errors.confirm = 'Passwords do not match.';
  return errors;
}

export function validateSignIn({ email = '', password = '' }) {
  const errors = {};
  if (!EMAIL_PATTERN.test(email.trim())) errors.email = 'Enter a valid email address.';
  if (password.length === 0) errors.password = 'Enter your password.';
  return errors;
}

/** Profile fields are all optional except name, address, city and postal code, which checkout also needs. */
export function validateProfile({ name = '', phone = '', address = '', city = '', postalCode = '' }) {
  const errors = {};
  if (name.trim().length < 2) errors.name = 'Enter your full name.';
  if (phone.trim() !== '' && !PHONE_PATTERN.test(phone.trim().replace(/[\s-]/g, ''))) {
    errors.phone = 'Enter a phone number with 10 to 13 digits.';
  }
  if (address.trim().length < 5) errors.address = 'Enter your street address.';
  if (city.trim().length < 2) errors.city = 'Enter your city.';
  if (!POSTAL_CODE_PATTERN.test(postalCode.trim())) errors.postalCode = 'Enter a 6-digit postal code.';
  return errors;
}

/** SHA-256 of "email:password". Only a demo-grade protection, since everything lives in the browser. */
export async function hashPassword(email, password) {
  const bytes = new TextEncoder().encode(`${normalizeEmail(email)}:${password}`);
  const digest = await globalThis.crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export function initialsOf(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  return parts
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}
