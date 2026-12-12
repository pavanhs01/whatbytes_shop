'use client';

import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import Toaster from '@/components/Toaster';
import { createToast, pushToast, removeToast } from '@/lib/toast';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const show = useCallback((message) => {
    const toast = createToast(message);
    setToasts((list) => pushToast(list, toast));
  }, []);

  const dismiss = useCallback((id) => {
    setToasts((list) => removeToast(list, id));
  }, []);

  const value = useMemo(() => ({ show, dismiss }), [show, dismiss]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <Toaster toasts={toasts} onDismiss={dismiss} />
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast must be used inside <ToastProvider>');
  return context;
}
