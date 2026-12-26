import { Star } from "lucide-react";

import { cn } from "@/lib/utils";

export function Stars({ rating, className }: { rating: number; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-0.5", className)} role="img" aria-label={`Rated ${rating.toFixed(1)} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          aria-hidden
          className={cn("size-4", rating >= n - 0.25 ? "fill-star text-star" : "fill-transparent text-current opacity-30")}
        />
      ))}
    </span>
  );
}
