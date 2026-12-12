'use client';

import { useState } from 'react';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';

/** Product photograph, verified color options, and verified same-model gallery images. */
export default function ProductDetailGallery({ product }) {
  const colors = product.colors ?? [];
  const [selectedColorIndex, setSelectedColorIndex] = useState(-1);
  const [activeSlide, setActiveSlide] = useState(0);
  const [failedImages, setFailedImages] = useState(() => new Set());
  const activeColor = colors[selectedColorIndex] ?? null;
  const images = activeColor?.images?.length ? activeColor.images : product.images?.length ? product.images : [product.image];
  const activeSlideIndex = Math.min(activeSlide, images.length - 1);
  const image = images[activeSlideIndex] ?? product.image;
  const displayImage = failedImages.has(image) && product.imageFallback ? product.imageFallback : image;

  const moveSlide = (direction) => {
    setActiveSlide((current) => (current + direction + images.length) % images.length);
  };

  const selectColor = (index) => {
    setSelectedColorIndex(index);
    setActiveSlide(0);
  };

  return (
    <div className="space-y-4">
      <div className="relative flex h-[320px] items-center justify-center overflow-hidden rounded-xl border border-slate-200/80 bg-white p-4 sm:h-[460px] sm:p-6">
        <img
          key={displayImage}
          src={displayImage}
          alt={`${product.title}${activeColor ? ` in ${activeColor.name}` : ''}, photo ${activeSlideIndex + 1} of ${images.length}`}
          className="max-h-full max-w-full object-contain object-center"
          onError={() => setFailedImages((current) => new Set(current).add(image))}
        />
        {images.length > 1 && (
          <>
            <button type="button" onClick={() => moveSlide(-1)} aria-label="Previous product photo" className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-slate-800 shadow ring-1 ring-slate-200 hover:bg-slate-50">
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button type="button" onClick={() => moveSlide(1)} aria-label="Next product photo" className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-slate-800 shadow ring-1 ring-slate-200 hover:bg-slate-50">
              <ChevronRight size={20} aria-hidden="true" />
            </button>
            <span className="absolute bottom-3 right-3 rounded-full bg-slate-900/75 px-2.5 py-1 text-xs font-semibold text-white">
              {activeSlideIndex + 1} / {images.length}
            </span>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-1" aria-label="More product photos">
          {images.map((photo, index) => (
            <button
              key={photo}
              type="button"
              onClick={() => setActiveSlide(index)}
              aria-label={`Show product photo ${index + 1}`}
              aria-current={activeSlideIndex === index ? 'true' : undefined}
              className={`flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-lg border bg-white p-1.5 ${activeSlideIndex === index ? 'border-brand ring-2 ring-brand/25' : 'border-slate-200 hover:border-slate-400'}`}
            >
              <img src={failedImages.has(photo) && product.imageFallback ? product.imageFallback : photo} alt="" className="h-full w-full object-contain" loading="lazy" />
            </button>
          ))}
        </div>
      )}

      {colors.length > 0 && (
        <section className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-4" aria-label={`Color options for ${product.title}`}>
          <p className="text-sm font-medium text-slate-700">
            Color{activeColor ? <>: <span className="font-bold text-slate-900">{activeColor.name}</span></> : ': Select a color'}
          </p>
          <div role="radiogroup" aria-label={`Color options for ${product.title}`} className="mt-3 flex flex-wrap gap-2.5">
            {colors.map((color, index) => {
              const selected = index === selectedColorIndex;
              const light = ['#F8FAFC', '#F1F5F9', '#FEF3C7', '#FEF9C3', '#E5E7EB', '#CBD5E1'].includes(color.hex.toUpperCase());
              return (
                <button
                  key={color.name}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => selectColor(index)}
                  className={`flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${selected ? 'border-brand bg-white text-brand-dark ring-2 ring-brand/35 shadow-xs' : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'}`}
                >
                  <span className={`flex h-5 w-5 items-center justify-center rounded-full border ${light ? 'border-slate-300' : 'border-black/15'}`} style={{ backgroundColor: color.hex }}>
                    {selected && <Check size={12} className={light ? 'text-slate-900' : 'text-white'} strokeWidth={3} aria-hidden="true" />}
                  </span>
                  {color.name}
                </button>
              );
            })}
          </div>
        </section>
      )}

    </div>
  );
}
