const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const POSTAL_CODE_PATTERN = /^\d{6}$/;

export const PAYMENT_METHODS = [
  { value: 'cod', label: 'Cash on delivery' },
  { value: 'card', label: 'Card (demo, no charge)' },
];

/** Returns an object of field-name -> message for every invalid field. An empty object means valid. */
export function validateCheckout(values) {
  const errors = {};
  const name = (values.name ?? '').trim();
  const email = (values.email ?? '').trim();
  const address = (values.address ?? '').trim();
  const city = (values.city ?? '').trim();
  const postalCode = (values.postalCode ?? '').trim();

  if (name.length < 2) errors.name = 'Enter your full name.';
  if (!EMAIL_PATTERN.test(email)) errors.email = 'Enter a valid email address.';
  if (address.length < 5) errors.address = 'Enter your street address.';
  if (city.length < 2) errors.city = 'Enter your city.';
  if (!POSTAL_CODE_PATTERN.test(postalCode)) errors.postalCode = 'Enter a 6-digit postal code.';
  if (!PAYMENT_METHODS.some((method) => method.value === values.payment)) {
    errors.payment = 'Choose a payment method.';
  }

  return errors;
}

/** Creates a short, human-readable order reference such as WB-7K3QXM. */
export function createOrderId(random = Math.random) {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) code += alphabet[Math.floor(random() * alphabet.length)];
  return `WB-${code}`;
}
