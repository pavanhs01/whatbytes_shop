'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import { initialsOf } from '@/lib/auth';

function Field({ id, label, error, ...inputProps }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-slate-700">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`mt-1 w-full rounded-md border bg-white px-3 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
          error ? 'border-red-500 focus:ring-red-200' : 'border-slate-300 focus:border-brand focus:ring-brand/30'
        }`}
        {...inputProps}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

function ProfileForm({ user }) {
  const { updateProfile } = useAuth();
  const { show } = useToast();
  const [values, setValues] = useState({
    name: user.name,
    phone: user.phone,
    address: user.address,
    city: user.city,
    postalCode: user.postalCode,
  });
  const [errors, setErrors] = useState({});

  const change = (field) => (event) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const result = updateProfile(values);
    if (result.errors) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    show('Profile saved');
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <Field id="profile-name" label="Full name" value={values.name} onChange={change('name')} error={errors.name} autoComplete="name" />
      </div>
      <div className="sm:col-span-2">
        <Field id="profile-email" label="Email (cannot be changed)" value={user.email} readOnly className="" />
      </div>
      <Field id="profile-phone" label="Phone (optional)" value={values.phone} onChange={change('phone')} error={errors.phone} autoComplete="tel" />
      <Field id="profile-postal" label="Postal code" inputMode="numeric" maxLength={6} value={values.postalCode} onChange={change('postalCode')} error={errors.postalCode} autoComplete="postal-code" />
      <div className="sm:col-span-2">
        <Field id="profile-address" label="Street address" value={values.address} onChange={change('address')} error={errors.address} autoComplete="street-address" />
      </div>
      <Field id="profile-city" label="City" value={values.city} onChange={change('city')} error={errors.city} autoComplete="address-level2" />
      <div className="flex items-end">
        <button type="submit" className="w-full rounded-md bg-brand px-5 py-2.5 text-sm font-medium text-white transition hover:bg-brand-dark sm:w-auto">
          Save changes
        </button>
      </div>
      {errors.form && (
        <p role="alert" className="text-sm text-red-600 sm:col-span-2">
          {errors.form}
        </p>
      )}
    </form>
  );
}

function OrderHistory({ orders }) {
  if (orders.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
        <p className="font-medium text-slate-900">No orders yet</p>
        <p className="mt-1 text-sm text-slate-600">Orders you place while signed in will appear here.</p>
        <Link href="/" className="mt-4 inline-block text-sm font-medium text-brand hover:underline">
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <ul className="space-y-4">
      {orders.map((order) => (
        <li key={order.id} className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200/70">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div>
              <p className="font-semibold text-slate-900">Order {order.id}</p>
              <p className="text-xs text-slate-500">
                {new Date(order.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
              </p>
            </div>
            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-800">Placed</span>
          </div>
          <ul className="mt-3 space-y-1 text-sm text-slate-700">
            {order.items.map((item) => (
              <li key={item.id} className="flex justify-between gap-3">
                <span>
                  {item.title} × {item.quantity}
                </span>
                <span>${item.price * item.quantity}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 flex justify-between border-t border-slate-100 pt-3 font-semibold text-slate-900">
            <span>Total</span>
            <span>${order.total}</span>
          </p>
        </li>
      ))}
    </ul>
  );
}

export default function AccountPage() {
  const router = useRouter();
  const { hydrated, currentUser, myOrders, signOut } = useAuth();
  const { show } = useToast();
  const [tab, setTab] = useState('profile');

  if (!hydrated) {
    return <div className="mx-auto max-w-5xl px-6 py-16 text-sm text-slate-500">Loading your account…</div>;
  }

  if (!currentUser) {
    return (
      <div className="mx-auto max-w-md px-6 py-16 text-center">
        <h1 className="text-2xl font-bold text-brand-dark">Sign in to see your account</h1>
        <p className="mt-2 text-sm text-slate-600">Your profile and orders are saved to your account.</p>
        <Link href="/login" className="mt-6 inline-block rounded-md bg-brand px-6 py-2.5 text-sm font-medium text-white transition hover:bg-brand-dark">
          Sign in or create an account
        </Link>
      </div>
    );
  }

  const handleSignOut = () => {
    signOut();
    show('You have signed out');
    router.push('/');
  };

  const tabs = [
    { value: 'profile', label: 'Profile' },
    { value: 'orders', label: `Orders (${myOrders.length})` },
  ];

  return (
    <div className="mx-auto max-w-5xl px-6 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-brand p-6 text-white">
        <div className="flex items-center gap-4">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/20 text-lg font-bold" aria-hidden="true">
            {initialsOf(currentUser.name)}
          </span>
          <div>
            <p className="text-lg font-semibold">{currentUser.name}</p>
            <p className="text-sm text-white/80">{currentUser.email}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleSignOut}
          className="rounded-md border border-white/50 px-4 py-2 text-sm font-medium transition hover:bg-white/10"
        >
          Sign out
        </button>
      </div>

      <div role="tablist" aria-label="Account sections" className="mt-8 flex gap-2 border-b border-slate-200">
        {tabs.map((item) => (
          <button
            key={item.value}
            id={`account-tab-${item.value}`}
            role="tab"
            type="button"
            aria-selected={tab === item.value}
            aria-controls={`account-panel-${item.value}`}
            onClick={() => setTab(item.value)}
            className={`-mb-px border-b-2 px-4 py-3 text-sm font-medium transition ${
              tab === item.value ? 'border-brand text-brand-dark' : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div id="account-panel-profile" role="tabpanel" aria-labelledby="account-tab-profile" hidden={tab !== 'profile'} className="mt-6">
        <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200/70">
          <h2 className="text-lg font-semibold text-slate-900">Your details</h2>
          <p className="mt-1 text-sm text-slate-600">These are used to pre-fill checkout.</p>
          <div className="mt-6">
            <ProfileForm key={currentUser.email} user={currentUser} />
          </div>
        </div>
      </div>

      <div id="account-panel-orders" role="tabpanel" aria-labelledby="account-tab-orders" hidden={tab !== 'orders'} className="mt-6">
        <OrderHistory orders={myOrders} />
      </div>
    </div>
  );
}
