'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Search } from 'lucide-react';

export default function SearchBar() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get('q') ?? '';
  const [value, setValue] = useState(urlQuery);

  // Keep the input in sync when the URL changes (e.g. back button or "Clear filters").
  useEffect(() => {
    setValue(urlQuery);
  }, [urlQuery]);

  // Push the search term to the URL after the user pauses typing.
  useEffect(() => {
    if (value.trim() === urlQuery.trim()) return;

    const timer = setTimeout(() => {
      const params = pathname === '/' ? new URLSearchParams(window.location.search) : new URLSearchParams();
      const term = value.trim();
      if (term) params.set('q', term);
      else params.delete('q');

      const qs = params.toString();
      router.replace(qs ? `/?${qs}` : '/', { scroll: false });
    }, 300);

    return () => clearTimeout(timer);
  }, [value, urlQuery, pathname, router]);

  return (
    <label className="relative flex w-full max-w-md items-center">
      <Search size={18} className="pointer-events-none absolute left-3 text-white/80" aria-hidden="true" />
      <input
        type="search"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Search for products..."
        aria-label="Search products"
        className="w-full rounded-md border border-white/50 bg-white/10 py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-white/70 focus:border-white focus:outline-none focus:ring-2 focus:ring-white/40"
      />
    </label>
  );
}
