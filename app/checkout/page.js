'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { PAYMENT_METHODS, createOrderId, validateCheckout } from '@/lib/checkout';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';

const emptyForm = { name: '', email: '', address: '', city: '', postalCode: '', payment: 'cod' };

export default function CheckoutPage() {
  const { lines, subtotal, count, hydrated, clearCart } = useCart();
  const { currentUser, addOrder } = useAuth();
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [order, setOrder] = useState(null);

  // Pre-fill from the signed-in profile without overwriting anything already typed.
  useEffect(() => {
    if (!currentUser) return;
    setForm((current) => ({
      ...current,
      name: current.name || currentUser.name,
      email: current.email || currentUser.email,
      address: current.address || currentUser.address,
      city: current.city || currentUser.city,
      postalCode: current.postalCode || currentUser.postalCode,
    }));
  }, [currentUser]);

  if (!hydrated) {
    return <div className="mx-auto max-w-7xl px-6 py-16 text-sm text-slate-500">Loading checkout…</div>;
  }

  if (order) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-20 text-center">
        <h1 className="text-3xl font-bold text-brand-dark">Thank you, your order is placed</h1>
        <p className="mt-3 text-slate-600">
          Order reference <span className="font-semibold text-slate-900">{order.id}</span>
        </p>
        <p className="mt-1 text-sm text-slate-600">
          {order.count} {order.count === 1 ? 'item' : 'items'} totalling ${order.total}. Confirmation sent to {order.email}.
        </p>
        {order.saved ? (
          <p className="mt-4 text-sm text-green-700">This order is saved to your account. You can see it under Orders.</p>
        ) : (
          <p className="mt-4 text-sm text-slate-600">
            <Link href="/login" className="font-medium text-brand hover:underline">Create an account</Link> to track your future orders.
          </p>
        )}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {order.saved && (
            <Link href="/account" className="rounded-md border border-slate-300 px-6 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50">
              View orders
            </Link>
          )}
          <Link href="/" className="rounded-md bg-brand px-6 py-2.5 text-sm font-medium text-white transition hover:bg-brand-dark">
            Continue shopping
          </Link>
        </div>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto flex max-w-7xl flex-col items-center px-6 py-20 text-center">
        <h1 className="text-3xl font-bold text-brand-dark">Nothing to check out</h1>
        <p className="mt-2 text-sm text-slate-600">Add some products to your cart first.</p>
        <Link href="/" className="mt-6 rounded-md bg-brand px-6 py-2.5 text-sm font-medium text-white transition hover:bg-brand-dark">
          Browse products
        </Link>
      </div>
    );
  }

  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const found = validateCheckout(form);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const firstInvalid = Object.keys(found)[0];
      document.getElementById(`field-${firstInvalid}`)?.focus();
      return;
    }

    const placed = {
      id: createOrderId(),
      date: new Date().toISOString(),
      items: lines.map(({ id, quantity, product }) => ({ id, title: product.title, price: product.price, quantity })),
      total: subtotal,
      count,
      email: form.email.trim(),
    };
    const saved = addOrder(placed);
    setOrder({ ...placed, saved });
    clearCart();
  };

  const fieldClass = (field) =>
    `mt-1 w-full rounded-md border bg-white px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
      errors[field] ? 'border-red-500 focus:ring-red-200' : 'border-slate-300 focus:border-brand focus:ring-brand/30'
    }`;

  const renderError = (field) =>
    errors[field] && (
      <p id={`error-${field}`} className="mt-1 text-xs text-red-600">
        {errors[field]}
      </p>
    );

  const describedBy = (field) => (errors[field] ? `error-${field}` : undefined);

  return (
    <div className="mx-auto max-w-7xl px-6 py-8">
      <h1 className="text-3xl font-bold text-brand-dark">Checkout</h1>
      {currentUser ? (
        <p className="mt-2 text-sm text-slate-600">Signed in as {currentUser.email}. This order will be saved to your account.</p>
      ) : (
        <p className="mt-2 text-sm text-slate-600">
          <Link href="/login" className="font-medium text-brand hover:underline">Sign in</Link> to save this order to your account.
        </p>
      )}

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
        <form onSubmit={handleSubmit} noValidate className="space-y-6 rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200/70">
          <fieldset className="grid gap-4 sm:grid-cols-2">
            <legend className="mb-2 text-lg font-semibold text-slate-900">Delivery details</legend>

            <div className="sm:col-span-2">
              <label htmlFor="field-name" className="text-sm font-medium text-slate-700">Full name</label>
              <input id="field-name" value={form.name} onChange={update('name')} aria-invalid={Boolean(errors.name)} aria-describedby={describedBy('name')} className={fieldClass('name')} autoComplete="name" />
              {renderError('name')}
            </div>

            <div>
              <label htmlFor="field-email" className="text-sm font-medium text-slate-700">Email</label>
              <input id="field-email" type="email" value={form.email} onChange={update('email')} aria-invalid={Boolean(errors.email)} aria-describedby={describedBy('email')} className={fieldClass('email')} autoComplete="email" />
              {renderError('email')}
            </div>

            <div>
              <label htmlFor="field-postalCode" className="text-sm font-medium text-slate-700">Postal code</label>
              <input id="field-postalCode" inputMode="numeric" maxLength={6} value={form.postalCode} onChange={update('postalCode')} aria-invalid={Boolean(errors.postalCode)} aria-describedby={describedBy('postalCode')} className={fieldClass('postalCode')} autoComplete="postal-code" />
              {renderError('postalCode')}
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="field-address" className="text-sm font-medium text-slate-700">Street address</label>
              <input id="field-address" value={form.address} onChange={update('address')} aria-invalid={Boolean(errors.address)} aria-describedby={describedBy('address')} className={fieldClass('address')} autoComplete="street-address" />
              {renderError('address')}
            </div>

            <div>
              <label htmlFor="field-city" className="text-sm font-medium text-slate-700">City</label>
              <input id="field-city" value={form.city} onChange={update('city')} aria-invalid={Boolean(errors.city)} aria-describedby={describedBy('city')} className={fieldClass('city')} autoComplete="address-level2" />
              {renderError('city')}
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-lg font-semibold text-slate-900">Payment</legend>
            <div className="mt-3 space-y-2">
              {PAYMENT_METHODS.map((method) => (
                <label key={method.value} className="flex cursor-pointer items-center gap-3 rounded-md border border-slate-200 px-4 py-3 text-sm has-[:checked]:border-brand">
                  <input type="radio" name="payment" value={method.value} checked={form.payment === method.value} onChange={update('payment')} className="h-4 w-4 accent-brand" />
                  {method.label}
                </label>
              ))}
            </div>
            {renderError('payment')}
          </fieldset>

          <button type="submit" className="w-full rounded-md bg-brand px-6 py-3 text-sm font-medium text-white transition hover:bg-brand-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 sm:w-auto">
            Place order
          </button>
        </form>

        <aside className="h-fit rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200/70">
          <h2 className="text-lg font-semibold text-slate-900">Order summary</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {lines.map(({ id, quantity, product }) => (
              <li key={id} className="flex justify-between gap-3">
                <span className="text-slate-700">{product.title} × {quantity}</span>
                <span className="font-medium">${product.price * quantity}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex justify-between border-t border-slate-200 pt-4 font-bold text-slate-900">
            <span>Total</span>
            <span>${subtotal}</span>
          </div>
          <Link href="/cart" className="mt-4 block text-center text-sm font-medium text-brand hover:underline">
            Edit cart
          </Link>
        </aside>
      </div>
    </div>
  );
}
