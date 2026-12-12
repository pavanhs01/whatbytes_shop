'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import { ShoppingCart, User } from 'lucide-react';
import SearchBar from './SearchBar';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { initialsOf } from '@/lib/auth';

export default function Header() {
  const { count, hydrated, openDrawer } = useCart();
  const { hydrated: authReady, currentUser } = useAuth();
  const signedIn = authReady && currentUser;

  return (
    <header className="bg-brand text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-4 gap-y-3 px-6 py-4">
        <Link href="/" aria-label="Whatbytes Shop home" className="shrink-0">
          <img src="/logo.svg" alt="Whatbytes Shop" className="h-9 w-auto" />
        </Link>

        {/* Full width on mobile (second row), centred between logo and cart on larger screens. */}
        <div className="order-last flex w-full justify-center sm:order-none sm:w-auto sm:flex-1">
          <Suspense fallback={null}>
            <SearchBar />
          </Suspense>
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-4">
          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Open cart, ${hydrated ? count : 0} items`}
            className="relative flex items-center gap-2 rounded-md bg-brand-dark px-5 py-2.5 text-sm font-semibold transition hover:bg-brand-dark/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ShoppingCart size={18} aria-hidden="true" />
            <span>Cart</span>
            {hydrated && count > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs font-bold">
                {count}
              </span>
            )}
          </button>

          <Link
            href={signedIn ? '/account' : '/login'}
            aria-label={signedIn ? `Your account, signed in as ${currentUser.name}` : 'Sign in'}
            title={signedIn ? currentUser.name : 'Sign in'}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-sm font-bold transition hover:bg-white/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            {signedIn ? initialsOf(currentUser.name) : <User size={20} aria-hidden="true" />}
          </Link>
        </div>
      </div>
    </header>
  );
}
