'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { MAX_QTY, useCart } from '@/context/CartContext';

export default function CartDrawer() {
  const { drawerOpen, closeDrawer, lines, count, subtotal, updateQuantity, removeItem } = useCart();
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!drawerOpen) return;

    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeDrawer();
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, [drawerOpen, closeDrawer]);

  if (!drawerOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      <button
        type="button"
        aria-label="Close cart"
        tabIndex={-1}
        onClick={closeDrawer}
        className="absolute inset-0 bg-slate-900/50 motion-safe:animate-fade-in"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-white shadow-2xl motion-safe:animate-drawer-in"
      >
        <header className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <h2 id="cart-drawer-title" className="text-lg font-semibold text-slate-900">
            Your cart{count > 0 && ` (${count})`}
          </h2>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeDrawer}
            aria-label="Close cart"
            className="rounded-md p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </header>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <ShoppingBag size={40} className="text-slate-300" aria-hidden="true" />
            <p className="mt-4 font-medium text-slate-900">Your cart is empty</p>
            <p className="mt-1 text-sm text-slate-600">Add a product and it will appear here.</p>
            <Link
              href="/"
              onClick={closeDrawer}
              className="mt-6 rounded-md bg-brand px-5 py-2.5 text-sm font-medium text-white transition hover:bg-brand-dark"
            >
              Browse products
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-slate-200 overflow-y-auto px-6">
              {lines.map(({ id, quantity, product }) => (
                <li key={id} className="flex gap-4 py-4">
                  <img
                    src={product.image}
                    alt=""
                    className="h-16 w-16 shrink-0 rounded-md bg-slate-50 object-contain p-1"
                  />
                  <div className="flex flex-1 flex-col gap-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link
                          href={`/product/${id}`}
                          onClick={closeDrawer}
                          className="text-sm font-medium text-slate-900 hover:text-brand"
                        >
                          {product.title}
                        </Link>
                        <p className="text-xs text-slate-500">${product.price} each</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(id)}
                        aria-label={`Remove ${product.title}`}
                        className="rounded p-1 text-slate-400 transition hover:bg-red-50 hover:text-red-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                      >
                        <Trash2 size={16} aria-hidden="true" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center overflow-hidden rounded-md border border-slate-300">
                        <button
                          type="button"
                          onClick={() => updateQuantity(id, quantity - 1)}
                          disabled={quantity <= 1}
                          aria-label={`Decrease quantity of ${product.title}`}
                          className="p-1.5 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <Minus size={14} aria-hidden="true" />
                        </button>
                        <span className="w-8 text-center text-sm font-medium" aria-live="polite">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(id, quantity + 1)}
                          disabled={quantity >= MAX_QTY}
                          aria-label={`Increase quantity of ${product.title}`}
                          className="p-1.5 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <Plus size={14} aria-hidden="true" />
                        </button>
                      </div>
                      <p className="text-sm font-semibold text-slate-900">${product.price * quantity}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <footer className="space-y-4 border-t border-slate-200 px-6 py-5">
              <div className="flex items-center justify-between text-base font-semibold text-slate-900">
                <span>Subtotal</span>
                <span aria-live="polite">${subtotal}</span>
              </div>
              <p className="text-xs text-slate-500">Free shipping. Taxes calculated at checkout.</p>
              <Link
                href="/checkout"
                onClick={closeDrawer}
                className="block w-full rounded-md bg-brand px-4 py-3 text-center text-sm font-medium text-white transition hover:bg-brand-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
              >
                Checkout
              </Link>
              <Link
                href="/cart"
                onClick={closeDrawer}
                className="block text-center text-sm font-medium text-brand hover:underline"
              >
                View full cart
              </Link>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
