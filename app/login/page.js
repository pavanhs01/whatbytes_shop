'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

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

export default function LoginPage() {
  const router = useRouter();
  const { hydrated, currentUser, signIn, register, signOut } = useAuth();
  const [mode, setMode] = useState('signin');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const switchMode = (next) => {
    setMode(next);
    setErrors({});
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    setSubmitting(true);
    setErrors({});
    const result = mode === 'signin' ? await signIn(data) : await register(data);
    setSubmitting(false);

    if (result.ok) router.push('/account');
    else setErrors(result.errors);
  };

  if (!hydrated) {
    return <div className="mx-auto max-w-md px-6 py-16 text-sm text-slate-500">Loading…</div>;
  }

  if (currentUser) {
    return (
      <div className="mx-auto max-w-md px-6 py-16 text-center">
        <h1 className="text-2xl font-bold text-brand-dark">You are signed in</h1>
        <p className="mt-2 text-sm text-slate-600">Signed in as {currentUser.email}.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/account" className="rounded-md bg-brand px-5 py-2.5 text-sm font-medium text-white transition hover:bg-brand-dark">
            Go to your account
          </Link>
          <button
            type="button"
            onClick={signOut}
            className="rounded-md border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Sign out
          </button>
        </div>
      </div>
    );
  }

  const isSignIn = mode === 'signin';

  return (
    <div className="mx-auto max-w-md px-6 py-12">
      <h1 className="text-3xl font-bold text-brand-dark">{isSignIn ? 'Sign in' : 'Create an account'}</h1>
      <p className="mt-2 text-sm text-slate-600">
        {isSignIn ? 'Sign in to see your orders and saved details.' : 'Save your details and track every order you place.'}
      </p>

      <div role="tablist" aria-label="Account access" className="mt-6 grid grid-cols-2 rounded-lg bg-slate-100 p-1">
        {[
          { value: 'signin', label: 'Sign in' },
          { value: 'register', label: 'Create account' },
        ].map((tab) => (
          <button
            key={tab.value}
            id={`tab-${tab.value}`}
            role="tab"
            type="button"
            aria-selected={mode === tab.value}
            aria-controls="auth-panel"
            onClick={() => switchMode(tab.value)}
            className={`rounded-md px-4 py-2 text-sm font-medium transition ${
              mode === tab.value ? 'bg-white text-brand-dark shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <form
        key={mode}
        id="auth-panel"
        role="tabpanel"
        aria-labelledby={isSignIn ? 'tab-signin' : 'tab-register'}
        onSubmit={handleSubmit}
        noValidate
        className="mt-6 space-y-5 rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200/70"
      >
        {!isSignIn && <Field id="auth-name" name="name" label="Full name" error={errors.name} autoComplete="name" />}
        <Field id="auth-email" name="email" type="email" label="Email" error={errors.email} autoComplete="email" />
        <Field
          id="auth-password"
          name="password"
          type="password"
          label="Password"
          error={errors.password}
          autoComplete={isSignIn ? 'current-password' : 'new-password'}
        />
        {!isSignIn && (
          <Field id="auth-confirm" name="confirm" type="password" label="Confirm password" error={errors.confirm} autoComplete="new-password" />
        )}

        {errors.form && (
          <p role="alert" className="text-sm text-red-600">
            {errors.form}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-md bg-brand px-4 py-3 text-sm font-medium text-white transition hover:bg-brand-dark disabled:opacity-60"
        >
          {submitting ? 'Please wait…' : isSignIn ? 'Sign in' : 'Create account'}
        </button>
      </form>
    </div>
  );
}
