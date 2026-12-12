'use client';

import { useState } from 'react';

export default function ProductCardImage({ src, fallback, alt }) {
  const [failed, setFailed] = useState(false);

  return (
    <img
      src={failed && fallback ? fallback : src}
      alt={alt}
      loading="lazy"
      className="h-full w-full object-contain object-center transition duration-300"
      onError={() => setFailed(true)}
    />
  );
}
