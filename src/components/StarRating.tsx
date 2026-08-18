import { Star } from "lucide-react";

interface StarRatingProps {
  rating: number;
  outOf?: number;
}

export function StarRating({ rating, outOf = 5 }: StarRatingProps) {
  return (
    <div className="flex items-center gap-1" role="img" aria-label={`${rating} от ${outOf} звезди`}>
      {Array.from({ length: outOf }, (_, index) => (
        <Star
          key={index}
          size={16}
          className={index < rating ? "fill-gold text-gold" : "text-fg/20"}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}
