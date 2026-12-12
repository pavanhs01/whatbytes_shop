'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState } from 'react';
import { getProduct } from '@/lib/products';
import { cartReducer, isValidItem, MAX_QTY } from '@/lib/cart';
import { useToast } from '@/context/ToastContext';

export { MAX_QTY };

const STORAGE_KEY = 'whatbytes-cart';
const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, []);
  const [hydrated, setHydrated] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { show: showToast } = useToast();

  // Restore the cart from localStorage once the app has mounted in the browser.
  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '[]');
      if (Array.isArray(saved)) {
        dispatch({ type: 'hydrate', items: saved.filter(isValidItem) });
      }
    } catch {
      // Corrupt storage is ignored and the cart starts empty.
    }
    setHydrated(true);
  }, []);

  // Persist every change, but only after hydration so we never overwrite saved data with an empty cart.
  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, hydrated]);

  const lines = useMemo(
    () => items.map((item) => ({ ...item, product: getProduct(item.id) })).filter((line) => line.product),
    [items]
  );

  const count = useMemo(() => lines.reduce((sum, line) => sum + line.quantity, 0), [lines]);
  const subtotal = useMemo(
    () => lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0),
    [lines]
  );

  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  const addItem = useCallback(
    (id, quantity = 1) => {
      const product = getProduct(id);
      if (!product) return;
      dispatch({ type: 'add', id: String(id), quantity });
      setDrawerOpen(true);
      showToast(`${product.title} added to cart`);
    },
    [showToast]
  );

  const updateQuantity = useCallback((id, quantity) => dispatch({ type: 'update', id, quantity }), []);

  const removeItem = useCallback(
    (id) => {
      const product = getProduct(id);
      dispatch({ type: 'remove', id });
      if (product) showToast(`${product.title} removed from cart`);
    },
    [showToast]
  );

  // Silent on purpose: checkout uses this after an order is placed.
  const clearCart = useCallback(() => dispatch({ type: 'clear' }), []);

  const value = useMemo(
    () => ({
      lines,
      count,
      subtotal,
      hydrated,
      drawerOpen,
      openDrawer,
      closeDrawer,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    }),
    [lines, count, subtotal, hydrated, drawerOpen, openDrawer, closeDrawer, addItem, updateQuantity, removeItem, clearCart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used inside <CartProvider>');
  }
  return context;
}
