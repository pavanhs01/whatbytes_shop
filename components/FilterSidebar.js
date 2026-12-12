'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { SlidersHorizontal, ChevronDown, RotateCcw } from 'lucide-react';
import { BRANDS, CATEGORIES, MAX_PRICE } from '@/lib/products';

/** Builds the next URL from the current query string, removing params set to defaults. */
function buildUrl(changes) {
  const next = new URLSearchParams(window.location.search);
  for (const [key, value] of Object.entries(changes)) {
    if (value === null || value === undefined || value === '' || value === 'all') next.delete(key);
    else next.set(key, value);
  }
  const qs = next.toString();
  return qs ? `/?${qs}` : '/';
}

export default function FilterSidebar({ category, min, max, brands = [] }) {
  const router = useRouter();
  const [range, setRange] = useState([min, max]);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [low, high] = range;

  // Follow the URL when filters are changed elsewhere (e.g. footer links, back button).
  useEffect(() => {
    setRange([min, max]);
  }, [min, max]);

  // Write the price range to the URL after the slider settles.
  useEffect(() => {
    if (low === min && high === max) return;

    const timer = setTimeout(() => {
      const isDefault = low === 0 && high === MAX_PRICE;
      router.replace(buildUrl({ price: isDefault ? null : `${low}-${high}` }), { scroll: false });
    }, 300);

    return () => clearTimeout(timer);
  }, [low, high, min, max, router]);

  const handleMin = (event) => {
    const next = Number(event.target.value);
    setRange(([, currentHigh]) => [Math.min(next, currentHigh), currentHigh]);
  };

  const handleMax = (event) => {
    const next = Number(event.target.value);
    setRange(([currentLow]) => [currentLow, Math.max(next, currentLow)]);
  };

  const selectCategory = (slug) => {
    router.replace(buildUrl({ category: slug }), { scroll: false });
  };

  const toggleBrand = (brand) => {
    const next = brands.includes(brand) ? brands.filter((b) => b !== brand) : [...brands, brand];
    router.replace(buildUrl({ brand: next.length ? next.join(',') : null }), { scroll: false });
  };

  const resetFilters = () => {
    setRange([0, MAX_PRICE]);
    router.replace('/', { scroll: false });
  };

  const activeFilterCount =
    (category !== 'all' ? 1 : 0) +
    brands.length +
    (min > 0 || max < MAX_PRICE ? 1 : 0);

  const leftPercent = (low / MAX_PRICE) * 100;
  const rightPercent = 100 - (high / MAX_PRICE) * 100;

  return (
    <div className="rounded-xl bg-brand p-4 text-white shadow-sm sm:p-6">
      {/* Header / Mobile Accordion Toggle */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          className="flex flex-1 items-center justify-between text-left lg:pointer-events-none"
        >
          <span className="flex items-center gap-2.5 text-lg font-semibold sm:text-xl">
            <SlidersHorizontal size={18} className="lg:hidden" aria-hidden="true" />
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1.5 text-xs font-bold text-brand-dark">
                {activeFilterCount}
              </span>
            )}
          </span>
          <ChevronDown
            size={20}
            aria-hidden="true"
            className={`transition-transform duration-200 lg:hidden ${mobileOpen ? 'rotate-180' : ''}`}
          />
        </button>

        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1 rounded-md bg-white/15 px-2.5 py-1 text-xs font-medium text-white transition hover:bg-white/25"
          >
            <RotateCcw size={12} aria-hidden="true" />
            Reset
          </button>
        )}
      </div>

      {/* Responsive Filter Controls: collapsible on <lg, always visible on lg+ */}
      <div
        className={`${
          mobileOpen ? 'mt-5 block' : 'hidden'
        } grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-6 lg:block lg:space-y-7`}
      >
        <fieldset>
          <legend className="text-sm font-semibold uppercase tracking-wider text-blue-100">
            Category
          </legend>
          <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-1">
            {CATEGORIES.map((option) => (
              <label key={option.slug} className="flex cursor-pointer items-center gap-2.5 text-sm hover:text-blue-100">
                <input
                  type="radio"
                  name="category"
                  value={option.slug}
                  checked={category === option.slug}
                  onChange={() => selectCategory(option.slug)}
                  className="h-4 w-4 shrink-0 cursor-pointer accent-white"
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-sm font-semibold uppercase tracking-wider text-blue-100">
            Brand
          </legend>
          <div className="mt-3 grid max-h-48 grid-cols-2 gap-2.5 overflow-y-auto pr-1 sm:grid-cols-1">
            {BRANDS.map((brand) => (
              <label key={brand} className="flex cursor-pointer items-center gap-2.5 text-sm hover:text-blue-100">
                <input
                  type="checkbox"
                  value={brand}
                  checked={brands.includes(brand)}
                  onChange={() => toggleBrand(brand)}
                  className="h-4 w-4 shrink-0 cursor-pointer accent-white"
                />
                <span className="truncate">{brand}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="sm:col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-100">Price</p>
            <span className="text-xs font-medium text-blue-100">
              ${low} – ${high}
            </span>
          </div>
          <div className="relative mt-4 h-5">
            <div className="absolute left-0 right-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-white/30" />
            <div
              className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-white"
              style={{ left: `${leftPercent}%`, right: `${rightPercent}%` }}
            />
            <input
              type="range"
              min={0}
              max={MAX_PRICE}
              step={10}
              value={low}
              onChange={handleMin}
              aria-label="Minimum price"
              className="range-input"
            />
            <input
              type="range"
              min={0}
              max={MAX_PRICE}
              step={10}
              value={high}
              onChange={handleMax}
              aria-label="Maximum price"
              className="range-input"
            />
          </div>
          <div className="mt-2 flex justify-between text-xs font-medium text-blue-100">
            <span>$0</span>
            <span>${MAX_PRICE}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
