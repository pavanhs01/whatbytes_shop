'use client';

import { useEffect, useState } from 'react';
import { useCart } from '@/context/CartContext';

export default function AddToCartButton({ productId, quantity = 1, className = '' }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(false), 1500);
    return () => clearTimeout(timer);
  }, [added]);

  const handleClick = () => {
    addItem(productId, quantity);
    setAdded(true);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`rounded-md bg-brand px-4 py-2.5 text-sm font-medium text-white transition hover:bg-brand-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${className}`}
    >
      {added ? 'Added to Cart' : 'Add to Cart'}
    </button>
  );
}
