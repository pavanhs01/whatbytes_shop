'use client';

import { useRouter } from 'next/navigation';
import { SORT_OPTIONS } from '@/lib/products';

export default function SortSelect({ value }) {
  const router = useRouter();

  const handleChange = (event) => {
    const next = new URLSearchParams(window.location.search);
    if (event.target.value === 'featured') next.delete('sort');
    else next.set('sort', event.target.value);

    const qs = next.toString();
    router.replace(qs ? `/?${qs}` : '/', { scroll: false });
  };

  return (
    <label className="flex items-center gap-2 text-sm text-slate-600">
      <span>Sort by</span>
      <select
        value={value}
        onChange={handleChange}
        className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30"
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
