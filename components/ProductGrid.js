import Link from 'next/link';
import ProductCard from './ProductCard';

export default function ProductGrid({ products }) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
        <h2 className="text-xl font-semibold text-slate-900">No products found</h2>
        <p className="mt-2 max-w-sm text-sm text-slate-600">
          Try a different search term, or change the category and price filters.
        </p>
        <Link
          href="/"
          className="mt-6 rounded-md bg-brand px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-dark"
        >
          Clear all filters
        </Link>
      </div>
    );
  }

  // 1 column on mobile, 2 on tablet (768px and up), 3 on desktop (1024px and up).
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
