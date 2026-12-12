import FilterSidebar from '@/components/FilterSidebar';
import ProductGrid from '@/components/ProductGrid';
import SortSelect from '@/components/SortSelect';
import {
  filterProducts,
  parseBrandsParam,
  parsePriceParam,
  parseSortParam,
  products,
  sortProducts,
} from '@/lib/products';

export const metadata = {
  title: 'Products · Whatbytes Shop',
};

export default async function HomePage({ searchParams }) {
  const params = await searchParams;
  const q = typeof params.q === 'string' ? params.q : '';
  const category = typeof params.category === 'string' ? params.category : 'all';
  const { min, max } = parsePriceParam(typeof params.price === 'string' ? params.price : undefined);
  const brands = parseBrandsParam(typeof params.brand === 'string' ? params.brand : undefined);
  const sort = parseSortParam(typeof params.sort === 'string' ? params.sort : undefined);

  const results = sortProducts(filterProducts(products, { q, category, brands, min, max }), sort);

  return (
    <div className="mx-auto w-full max-w-screen-2xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[270px_minmax(0,1fr)] lg:gap-8 xl:grid-cols-[290px_minmax(0,1fr)]">
        <aside className="lg:sticky lg:top-6 lg:self-start">
          <FilterSidebar category={category} min={min} max={max} brands={brands} />
        </aside>

        <section aria-labelledby="product-listing-heading" className="min-w-0">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h1 id="product-listing-heading" className="text-2xl font-bold text-brand-dark sm:text-3xl">
              Product Listing
            </h1>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <p className="text-sm text-slate-500" aria-live="polite">
                {results.length} {results.length === 1 ? 'product' : 'products'}
              </p>
              <SortSelect value={sort} />
            </div>
          </div>
          <ProductGrid products={results} />
        </section>
      </div>
    </div>
  );
}
