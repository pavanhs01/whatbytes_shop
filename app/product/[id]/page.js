import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BadgeCheck, Star } from 'lucide-react';
import ProductDetailActions from '@/components/ProductDetailActions';
import ProductDetailGallery from '@/components/ProductDetailGallery';
import Rating from '@/components/Rating';
import { getProduct, products } from '@/lib/products';
import { reviewsByProduct, timeAgo } from '@/lib/reviews';

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = getProduct(id);
  return { title: product ? `${product.title} · Whatbytes Shop` : 'Product not found' };
}

export default async function ProductPage({ params }) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) notFound();

  const allReviews = reviewsByProduct[product.id] ?? [];
  const displayedReviews = allReviews.slice(0, 3);
  const totalRatings = product.totalRatings ?? 1250;
  const breakdown = product.ratingBreakdown ?? { 5: 68, 4: 20, 3: 7, 2: 3, 1: 2 };

  return (
    <div className="mx-auto max-w-screen-2xl px-4 py-8 sm:px-6 lg:px-8">
      <Link href="/" className="text-sm font-medium text-brand hover:underline">
        ← Back to products
      </Link>

      {/* Main Product Details Grid */}
      <div className="mt-6 grid gap-8 md:grid-cols-2 lg:gap-12">
        <div className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200/70 sm:p-6">
          <ProductDetailGallery product={product} />
        </div>

        <div className="flex flex-col justify-start">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand">{product.brand}</p>
          <h1 className="mt-1 text-2xl font-bold leading-snug text-slate-900 sm:text-3xl">
            {product.title}
          </h1>

          {/* Top Compact Rating Summary (Global Ratings vs. 3 Featured Reviews) */}
          <div className="mt-3 flex flex-wrap items-center gap-2.5 text-sm">
            <span className="inline-flex items-center gap-1 rounded bg-emerald-600 px-2 py-0.5 text-xs font-bold text-white">
              {product.rating.toFixed(1)} <Star size={11} className="fill-current" aria-hidden="true" />
            </span>
            <Rating rating={product.rating} />
            <a href="#reviews-heading" className="font-medium text-brand hover:underline">
              {totalRatings.toLocaleString()} ratings
            </a>
            <span className="text-slate-300">|</span>
            <a href="#customer-reviews-list" className="text-slate-600 hover:text-brand hover:underline">
              {displayedReviews.length} featured customer reviews
            </a>
          </div>

          <div className="mt-4 border-y border-slate-200/80 py-4">
            <p className="text-3xl font-bold text-slate-900">${product.price}</p>
            <p className="mt-1 text-xs font-medium text-emerald-700">
              In stock · Free delivery &amp; 30-day returns
            </p>
          </div>

          <p className="mt-5 leading-relaxed text-slate-700">{product.description}</p>

          <dl className="mt-5 flex gap-2 text-sm">
            <dt className="font-medium text-slate-900">Category:</dt>
            <dd className="capitalize text-slate-700">{product.category}</dd>
          </dl>

          <ProductDetailActions product={product} />
        </div>
      </div>

      {/* Amazon / Flipkart-Style Ratings Summary & 3 Visible Customer Reviews */}
      <section className="mt-14 border-t border-slate-200 pt-10" aria-labelledby="reviews-heading">
        <h2 id="reviews-heading" className="text-2xl font-bold text-slate-900">
          Ratings &amp; Reviews
        </h2>

        <div className="mt-6 grid gap-8 lg:grid-cols-[360px_minmax(0,1fr)] lg:gap-12">
          {/* Left: Overall Global Rating Summary & Star Breakdown */}
          <div className="h-fit rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200/70">
            <h3 className="text-base font-semibold text-slate-900">Customer Ratings Summary</h3>

            <div className="mt-3 flex items-center gap-3.5">
              <span className="text-4xl font-extrabold text-slate-900">
                {product.rating.toFixed(1)}
              </span>
              <div>
                <Rating rating={product.rating} size={18} />
                <p className="mt-1 text-xs font-medium text-slate-600">
                  {totalRatings.toLocaleString()} global ratings
                </p>
              </div>
            </div>

            {/* 5-Star to 1-Star Distribution Bars */}
            <div className="mt-6 space-y-2.5">
              {[5, 4, 3, 2, 1].map((starLevel) => {
                const pct = breakdown[starLevel] ?? 0;
                return (
                  <div key={starLevel} className="flex items-center gap-3 text-xs">
                    <span className="flex w-11 shrink-0 items-center gap-1 font-medium text-slate-700">
                      <span>{starLevel}</span>
                      <Star size={12} className="fill-amber-400 text-amber-400" aria-hidden="true" />
                    </span>
                    <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-brand"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="w-9 text-right font-medium text-slate-600">{pct}%</span>
                  </div>
                );
              })}
            </div>

            <p className="mt-5 border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-500">
              Showing {displayedReviews.length} highlighted written reviews from{' '}
              {totalRatings.toLocaleString()} verified global product ratings.
            </p>
          </div>

          {/* Right: Strictly 3 Visible Written Customer Reviews */}
          <div id="customer-reviews-list">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-semibold text-slate-900">
                Top Customer Reviews (Showing {displayedReviews.length} of {totalRatings.toLocaleString()} ratings)
              </h3>
              <span className="text-xs font-medium text-slate-500">Verified buyer feedback</span>
            </div>

            {displayedReviews.length === 0 ? (
              <p className="text-sm text-slate-600">No written reviews yet.</p>
            ) : (
              <ul className="space-y-4">
                {displayedReviews.map((review) => (
                  <li
                    key={`${review.name}-${review.daysAgo}`}
                    className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200/70"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand/10 text-xs font-bold text-brand-dark">
                        {review.name.charAt(0)}
                      </span>
                      <p className="font-semibold text-slate-900">{review.name}</p>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
                        <BadgeCheck size={12} aria-hidden="true" /> Verified Purchase
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-700">{review.comment}</p>

                    <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <Rating rating={review.rating} size={14} />
                      <span className="font-semibold text-slate-700">{review.rating}.0</span>
                      <span aria-hidden="true">·</span>
                      <span>Reviewed {timeAgo(review.daysAgo)}</span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
