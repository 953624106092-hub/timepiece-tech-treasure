import { createFileRoute, Link, notFound, useNavigate, type ErrorComponentProps } from "@tanstack/react-router";
import { Check, Minus, Plus, ShoppingBag, Zap } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { Stars } from "@/components/stars";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";
import { discountPercent, MAX_QTY } from "@/lib/cart-math";
import { averageRating, formatPrice, getProduct, products } from "@/lib/products";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/product/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { name: product.name, tagline: product.tagline };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Watch not found — TIMEPRO" }, { name: "robots", content: "noindex" }] };
    const title = `${loaderData.name} — Price, Specs & Reviews`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.tagline },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.tagline },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProductPage,
  notFoundComponent: ProductNotFound,
  errorComponent: ProductError,
});

function ProductNotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-32 text-center">
      <h1 className="text-3xl font-bold">We couldn't find that watch</h1>
      <p className="mt-3 text-muted-foreground">It may have been renamed or is no longer sold.</p>
      <Button asChild variant="glow" size="xl" className="mt-8">
        <Link to="/shop">Browse all watches</Link>
      </Button>
    </div>
  );
}

function ProductError({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <div className="mx-auto max-w-xl px-4 py-32 text-center">
      <h1 className="text-3xl font-bold">This watch didn't load</h1>
      <p className="mt-3 text-muted-foreground">Please try again in a moment.</p>
      <Button asChild variant="glow" size="xl" className="mt-8">
        <Link to="/shop">Back to the shop</Link>
      </Button>
    </div>
  );
}

function ProductPage() {
  const { slug } = Route.useParams();
  const product = getProduct(slug);
  const { add } = useCart();
  const navigate = useNavigate();
  const [active, setActive] = useState(0);
  const [qty, setQty] = useState(1);

  if (!product) return <ProductNotFound />;

  const off = discountPercent(product.price, product.mrp);
  const rating = averageRating(product.reviews);
  const shortName = product.name.replace("TIMEPRO ", "");
  const current = product.images[active] ?? product.images[0];
  const others = products.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
        <Link to="/" className="hover:text-foreground">Home</Link> <span aria-hidden>/</span>{" "}
        <Link to="/shop" className="hover:text-foreground">Shop</Link> <span aria-hidden>/</span>{" "}
        <span className="text-foreground">{shortName}</span>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="animate-fade-up">
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card">
            {current && (
              <img
                key={current.src}
                src={current.src}
                alt={current.alt}
                width={1024}
                height={1024}
                fetchPriority="high"
                className="animate-fade-up aspect-square w-full object-cover"
              />
            )}
            {off > 0 && (
              <span className="absolute left-4 top-4 rounded-full bg-primary px-3.5 py-1.5 text-sm font-bold text-primary-foreground">
                {off}% OFF
              </span>
            )}
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3" role="group" aria-label="Product photos">
            {product.images.map((img, i) => (
              <button
                key={img.src}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show photo ${i + 1}: ${img.alt}`}
                aria-pressed={i === active}
                className={cn(
                  "overflow-hidden rounded-2xl border-2 transition-all",
                  i === active ? "border-primary shadow-glow" : "border-transparent opacity-60 hover:opacity-100",
                )}
              >
                <img src={img.src} alt="" loading="lazy" width={300} height={300} className="aspect-square w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div className="animate-fade-up" style={{ animationDelay: "120ms" }}>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-glow">{product.badge}</p>
          <h1 className="mt-3 text-4xl font-bold sm:text-5xl">{product.name}</h1>
          <a href="#reviews" className="mt-4 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <Stars rating={rating} />
            <span className="font-semibold text-foreground">{rating.toFixed(1)}</span>
            <span>· {product.reviews.length} reviews</span>
          </a>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{product.description}</p>

          <div className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span className="font-display text-4xl font-bold" data-testid="product-price">{formatPrice(product.price)}</span>
            <span className="text-xl text-muted-foreground line-through">{formatPrice(product.mrp)}</span>
            {off > 0 && (
              <span className="rounded-full bg-primary/15 px-3 py-1 text-sm font-semibold text-primary-glow">
                You save {formatPrice(product.mrp - product.price)} ({off}%)
              </span>
            )}
          </div>

          <ul className="mt-8 grid gap-2.5 sm:grid-cols-2">
            {product.highlights.map((h) => (
              <li key={h} className="flex items-center gap-2.5 text-sm">
                <span className="grid size-5 shrink-0 place-items-center rounded-full bg-primary/20 text-primary-glow">
                  <Check className="size-3" />
                </span>
                {h}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex items-center gap-4">
            <span className="text-sm font-medium text-muted-foreground">Quantity</span>
            <div className="inline-flex items-center rounded-full border border-border bg-card">
              <Button variant="ghost" size="icon-lg" className="rounded-full" aria-label="Decrease quantity" disabled={qty <= 1} onClick={() => setQty((q) => Math.max(1, q - 1))}>
                <Minus />
              </Button>
              <span className="w-8 text-center font-semibold" aria-live="polite" data-testid="product-qty">{qty}</span>
              <Button variant="ghost" size="icon-lg" className="rounded-full" aria-label="Increase quantity" disabled={qty >= MAX_QTY} onClick={() => setQty((q) => Math.min(MAX_QTY, q + 1))}>
                <Plus />
              </Button>
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Button
              variant="glass"
              size="xl"
              className="h-14"
              onClick={() => {
                add(product.slug, qty);
                toast.success(`${shortName} added to your cart`);
              }}
            >
              <ShoppingBag /> Add to Cart
            </Button>
            <Button
              variant="glow"
              size="xl"
              className="h-14"
              onClick={() => {
                add(product.slug, qty);
                void navigate({ to: "/cart" });
              }}
            >
              <Zap /> Buy Now
            </Button>
          </div>
        </div>
      </div>

      <section className="mt-20 lg:mt-28" aria-labelledby="specs-heading">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-glow">Specifications</p>
          <h2 id="specs-heading" className="mt-3 text-3xl font-bold sm:text-4xl">The details</h2>
        </Reveal>
        <Reveal delay={100}>
          <dl className="mt-8 grid overflow-hidden rounded-3xl border border-border bg-card md:grid-cols-2">
            {product.specs.map((s) => (
              <div key={s.label} className="grid grid-cols-[8.5rem_minmax(0,1fr)] gap-4 border-b border-border px-6 py-4 text-sm last:border-b-0 md:[&:nth-last-child(2):nth-child(odd)]:border-b-0">
                <dt className="font-medium text-muted-foreground">{s.label}</dt>
                <dd className="font-medium">{s.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      <section id="reviews" className="mt-20 scroll-mt-24 lg:mt-28" aria-labelledby="reviews-heading">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-glow">Customer reviews</p>
          <h2 id="reviews-heading" className="mt-3 text-3xl font-bold sm:text-4xl">What owners say</h2>
        </Reveal>
        <div className="mt-8 grid gap-8 lg:grid-cols-[20rem_minmax(0,1fr)]">
          <Reveal>
            <div className="rounded-3xl border border-border bg-card p-7">
              <div className="font-display text-6xl font-bold">{rating.toFixed(1)}</div>
              <Stars rating={rating} className="mt-3" />
              <p className="mt-2 text-sm text-muted-foreground">Based on {product.reviews.length} reviews</p>
              <div className="mt-6 space-y-2">
                {[5, 4, 3, 2, 1].map((n) => {
                  const count = product.reviews.filter((r) => r.rating === n).length;
                  const pct = product.reviews.length ? (count / product.reviews.length) * 100 : 0;
                  return (
                    <div key={n} className="grid grid-cols-[1.5rem_minmax(0,1fr)_1.5rem] items-center gap-3 text-xs text-muted-foreground">
                      <span>{n}★</span>
                      <div className="h-2 overflow-hidden rounded-full bg-muted">
                        <div className="h-full rounded-full bg-gradient-primary" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="text-right">{count}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {product.reviews.map((r, i) => (
              <Reveal key={r.name} delay={i * 70}>
                <article className="h-full rounded-3xl border border-border bg-card p-6">
                  <div className="flex items-center justify-between gap-3">
                    <Stars rating={r.rating} />
                    <time className="text-xs text-muted-foreground">{r.date}</time>
                  </div>
                  <h3 className="mt-4 text-base font-semibold">{r.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.body}</p>
                  <p className="mt-5 text-sm">
                    <span className="font-semibold">{r.name}</span> <span className="text-muted-foreground">· {r.city}</span>
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-20 lg:mt-28" aria-labelledby="more-heading">
        <h2 id="more-heading" className="text-2xl font-bold sm:text-3xl">You may also like</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((p, i) => (
            <Reveal key={p.slug} delay={i * 90}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
