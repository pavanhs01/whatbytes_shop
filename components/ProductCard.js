import Link from 'next/link';
import AddToCartButton from './AddToCartButton';
import ProductCardImage from './ProductCardImage';
import Rating from './Rating';

export default function ProductCard({ product }) {
  const { id, title, price, image, rating, featured, description, category } = product;
  const detailHref = `/product/${id}`;

  return (
    <article
      className={`flex flex-col rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200/70 transition hover:shadow-md ${
        featured ? 'md:col-span-2 lg:col-span-2 md:flex-row md:items-center md:gap-8 md:p-6' : ''
      }`}
    >
      <Link
        href={detailHref}
        className={`flex aspect-[4/3] items-center justify-center overflow-hidden rounded-lg bg-white p-3 ${featured ? 'md:w-1/2' : ''}`}
      >
        <ProductCardImage src={image} fallback={product.imageFallback} alt={title} />
      </Link>

      <div className={`flex flex-1 flex-col ${featured ? 'mt-4 md:mt-0 md:w-1/2' : 'mt-3'}`}>
        <Link href={detailHref} className="line-clamp-2 text-base font-semibold leading-snug text-slate-900 hover:text-brand">
          {title}
        </Link>
        <p className="mt-1 text-lg font-bold text-slate-900">${price}</p>
        <div className="mt-1 flex items-center gap-2 text-xs text-slate-500">
          <Rating rating={rating} size={14} />
          <span>{rating.toFixed(1)}</span>
        </div>

        {featured && (
          <>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">{description}</p>
            <dl className="mt-4 text-sm">
              <dt className="font-medium text-slate-900">Category</dt>
              <dd className="mt-1 capitalize text-slate-700">{category}</dd>
            </dl>
          </>
        )}

        <div className={`mt-auto pt-4 ${featured ? 'flex justify-end' : ''}`}>
          <AddToCartButton productId={id} className={featured ? 'w-full sm:w-auto sm:px-10 sm:py-3' : 'w-full'} />
        </div>
      </div>
    </article>
  );
}
