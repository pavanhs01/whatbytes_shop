import { Star, StarHalf } from 'lucide-react';

export default function Rating({ rating, size = 16 }) {
  return (
    <div className="flex items-center gap-0.5 text-brand" role="img" aria-label={`Rated ${rating} out of 5`}>
      {Array.from({ length: 5 }, (_, index) => {
        const value = index + 1;
        if (rating >= value) return <Star key={value} size={size} className="fill-current" />;
        if (rating >= value - 0.5) return <StarHalf key={value} size={size} className="fill-current" />;
        return <Star key={value} size={size} className="text-slate-300" />;
      })}
    </div>
  );
}
