'use client';

import Link from 'next/link';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { MAX_QTY, useCart } from '@/context/CartContext';

export default function CartPage() {
  const { lines, subtotal, count, hydrated, updateQuantity, removeItem, clearCart } = useCart();

  if (!hydrated) {
    return <div className="mx-auto max-w-7xl px-6 py-16 text-sm text-slate-500">Loading your cart…</div>;
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto flex max-w-7xl flex-col items-center px-6 py-20 text-center">
        <h1 className="text-3xl font-bold text-brand-dark">Your cart is empty</h1>
        <p className="mt-2 text-sm text-slate-600">Add a product to see it here.</p>
        <Link
          href="/"
          className="mt-6 rounded-md bg-brand px-6 py-2.5 text-sm font-medium text-white transition hover:bg-brand-dark"
        >
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-8">
      <h1 className="text-3xl font-bold text-brand-dark">Your Cart</h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
        <ul className="space-y-4">
          {lines.map(({ id, quantity, product }) => (
            <li
              key={id}
              className="flex gap-4 rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200/70 sm:p-5"
            >
              <Link href={`/product/${id}`} className="shrink-0">
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-24 w-24 rounded-md bg-slate-50 object-contain p-1"
                />
              </Link>

              <div className="flex flex-1 flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <Link href={`/product/${id}`} className="font-semibold text-slate-900 hover:text-brand">
                    {product.title}
                  </Link>
                  <p className="text-sm text-slate-600">${product.price} each</p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex items-center overflow-hidden rounded-md border border-slate-300">
                    <button
                      type="button"
                      onClick={() => updateQuantity(id, quantity - 1)}
                      disabled={quantity <= 1}
                      aria-label={`Decrease quantity of ${product.title}`}
                      className="p-2 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Minus size={14} aria-hidden="true" />
                    </button>
                    <span className="w-10 text-center text-sm font-medium" aria-live="polite">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(id, quantity + 1)}
                      disabled={quantity >= MAX_QTY}
                      aria-label={`Increase quantity of ${product.title}`}
                      className="p-2 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Plus size={14} aria-hidden="true" />
                    </button>
                  </div>

                  <p className="w-24 text-right font-semibold text-slate-900">
                    ${product.price * quantity}
                  </p>

                  <button
                    type="button"
                    onClick={() => removeItem(id)}
                    aria-label={`Remove ${product.title} from cart`}
                    className="rounded-md p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 size={18} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="h-fit rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200/70">
          <h2 className="text-lg font-semibold text-slate-900">Price summary</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-slate-600">Items ({count})</dt>
              <dd className="font-medium text-slate-900">${subtotal}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-600">Shipping</dt>
              <dd className="font-medium text-slate-900">Free</dd>
            </div>
          </dl>
          <div className="mt-4 flex justify-between border-t border-slate-200 pt-4 text-base font-bold text-slate-900">
            <span>Total</span>
            <span>${subtotal}</span>
          </div>

          <Link
            href="/checkout"
            className="mt-6 block w-full rounded-md bg-brand px-4 py-3 text-center text-sm font-medium text-white transition hover:bg-brand-dark"
          >
            Proceed to checkout
          </Link>
          <button
            type="button"
            onClick={clearCart}
            className="mt-3 w-full text-sm font-medium text-slate-600 hover:text-red-600 hover:underline"
          >
            Clear cart
          </button>
        </aside>
      </div>
    </div>
  );
}
