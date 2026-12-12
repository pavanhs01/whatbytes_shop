'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Minus, Plus } from 'lucide-react';
import { MAX_QTY, useCart } from '@/context/CartContext';

export default function ProductDetailActions({ product }) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const changeQuantity = (delta) => {
    setQuantity((current) => Math.min(MAX_QTY, Math.max(1, current + delta)));
  };

  const handleAdd = () => {
    addItem(product.id, quantity);
    setAdded(true);
  };

  return (
    <div className="mt-8 space-y-5">
      <div className="flex items-center gap-4">
        <span className="text-sm font-medium text-slate-900">Quantity</span>
        <div className="flex items-center overflow-hidden rounded-md border border-slate-300 bg-white">
          <button
            type="button"
            onClick={() => changeQuantity(-1)}
            disabled={quantity <= 1}
            aria-label="Decrease quantity"
            className="p-2.5 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Minus size={16} aria-hidden="true" />
          </button>
          <span className="w-12 text-center text-sm font-medium" aria-live="polite">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => changeQuantity(1)}
            disabled={quantity >= MAX_QTY}
            aria-label="Increase quantity"
            className="p-2.5 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Plus size={16} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleAdd}
          className="rounded-md bg-brand px-8 py-3 text-sm font-medium text-white transition hover:bg-brand-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
        >
          Add to Cart
        </button>
        {added && (
          <Link href="/cart" className="text-sm font-medium text-brand hover:underline">
            Added. View cart
          </Link>
        )}
      </div>
    </div>
  );
}
