'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { hashPassword, normalizeEmail, validateProfile, validateRegister, validateSignIn } from '@/lib/auth';

const USERS_KEY = 'whatbytes-users';
const SESSION_KEY = 'whatbytes-session';
const ORDERS_KEY = 'whatbytes-orders';
const SECURE_CONTEXT_MESSAGE = 'Accounts need a secure connection. Open the site on https or on localhost.';

const AuthContext = createContext(null);

function readJson(key, fallback) {
  try {
    const value = JSON.parse(window.localStorage.getItem(key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

export function AuthProvider({ children }) {
  const [users, setUsers] = useState({});
  const [orders, setOrders] = useState({});
  const [sessionEmail, setSessionEmail] = useState(null);
  const [hydrated, setHydrated] = useState(false);

  // Load accounts, orders and the signed-in session after mount.
  useEffect(() => {
    setUsers(readJson(USERS_KEY, {}));
    setOrders(readJson(ORDERS_KEY, {}));
    const session = readJson(SESSION_KEY, null);
    setSessionEmail(typeof session === 'string' ? session : null);
    setHydrated(true);
  }, []);

  // Persist after hydration only, so saved data is never overwritten with empty defaults.
  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }, [users, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  }, [orders, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    if (sessionEmail) window.localStorage.setItem(SESSION_KEY, JSON.stringify(sessionEmail));
    else window.localStorage.removeItem(SESSION_KEY);
  }, [sessionEmail, hydrated]);

  // The signed-in user without the password hash, safe to pass to components.
  const currentUser = useMemo(() => {
    const user = sessionEmail ? users[sessionEmail] : null;
    if (!user) return null;
    const { passwordHash, ...safe } = user;
    return safe;
  }, [users, sessionEmail]);

  const register = useCallback(
    async (values) => {
      const errors = validateRegister(values);
      if (Object.keys(errors).length > 0) return { errors };

      const email = normalizeEmail(values.email);
      if (users[email]) return { errors: { email: 'An account with this email already exists. Sign in instead.' } };

      let passwordHash;
      try {
        passwordHash = await hashPassword(email, values.password);
      } catch {
        return { errors: { form: SECURE_CONTEXT_MESSAGE } };
      }

      const user = {
        name: values.name.trim(),
        email,
        phone: '',
        address: '',
        city: '',
        postalCode: '',
        passwordHash,
        createdAt: new Date().toISOString(),
      };
      setUsers((previous) => ({ ...previous, [email]: user }));
      setSessionEmail(email);
      return { ok: true };
    },
    [users]
  );

  const signIn = useCallback(
    async (values) => {
      const errors = validateSignIn(values);
      if (Object.keys(errors).length > 0) return { errors };

      const email = normalizeEmail(values.email);
      let passwordHash;
      try {
        passwordHash = await hashPassword(email, values.password);
      } catch {
        return { errors: { form: SECURE_CONTEXT_MESSAGE } };
      }

      const user = users[email];
      if (!user || user.passwordHash !== passwordHash) {
        return { errors: { form: 'Incorrect email or password.' } };
      }
      setSessionEmail(email);
      return { ok: true };
    },
    [users]
  );

  const signOut = useCallback(() => setSessionEmail(null), []);

  const updateProfile = useCallback(
    (values) => {
      if (!sessionEmail) return { errors: { form: 'Sign in to update your profile.' } };
      const errors = validateProfile(values);
      if (Object.keys(errors).length > 0) return { errors };

      setUsers((previous) => ({
        ...previous,
        [sessionEmail]: {
          ...previous[sessionEmail],
          name: values.name.trim(),
          phone: values.phone.trim(),
          address: values.address.trim(),
          city: values.city.trim(),
          postalCode: values.postalCode.trim(),
        },
      }));
      return { ok: true };
    },
    [sessionEmail]
  );

  /** Saves an order to the signed-in account. Returns false for guests, whose orders are not kept. */
  const addOrder = useCallback(
    (order) => {
      if (!sessionEmail) return false;
      setOrders((previous) => ({
        ...previous,
        [sessionEmail]: [order, ...(previous[sessionEmail] ?? [])],
      }));
      return true;
    },
    [sessionEmail]
  );

  const myOrders = sessionEmail ? orders[sessionEmail] ?? [] : [];

  const value = useMemo(
    () => ({ hydrated, currentUser, myOrders, register, signIn, signOut, updateProfile, addOrder }),
    [hydrated, currentUser, myOrders, register, signIn, signOut, updateProfile, addOrder]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside <AuthProvider>');
  return context;
}
