import { Link } from "@tanstack/react-router";
import { ShoppingBag } from "lucide-react";
import { toast } from "sonner";

import { Stars } from "@/components/stars";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";
import { discountPercent } from "@/lib/cart-math";
import { averageRating, formatPrice, type Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const off = discountPercent(product.price, product.mrp);
  const image = product.images[0];
  const shortName = product.name.replace("TIMEPRO ", "");

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card transition-all duration-500 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-glow">
      <Link to="/product/$slug" params={{ slug: product.slug }} className="relative block aspect-square overflow-hidden" aria-label={`View ${product.name}`}>
        {image && (
          <img
            src={image.src}
            alt={image.alt}
            loading="lazy"
            width={1024}
            height={1024}
            className="size-full object-cover transition-transform duration-700 group-hover:scale-108"
          />
        )}
        <span className="absolute left-4 top-4 rounded-full bg-background/70 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-foreground backdrop-blur-md">
          {product.badge}
        </span>
        {off > 0 && (
          <span className="absolute right-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">
            {off}% OFF
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl font-semibold">
          <Link to="/product/$slug" params={{ slug: product.slug }} className="hover:text-primary-glow">
            {shortName}
          </Link>
        </h3>
        <div className="mt-1.5 flex items-center gap-2 text-sm text-muted-foreground">
          <Stars rating={averageRating(product.reviews)} />
          <span>({product.reviews.length})</span>
        </div>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{product.tagline}</p>
        <div className="mt-5 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3">
          <div className="min-w-0">
            <div className="text-xl font-bold">{formatPrice(product.price)}</div>
            <div className="text-sm text-muted-foreground line-through">{formatPrice(product.mrp)}</div>
          </div>
          <Button
            variant="glow"
            size="icon-lg"
            className="shrink-0"
            aria-label={`Add ${product.name} to cart`}
            onClick={() => {
              add(product.slug);
              toast.success(`${shortName} added to your cart`);
            }}
          >
            <ShoppingBag />
          </Button>
        </div>
      </div>
    </article>
  );
}
