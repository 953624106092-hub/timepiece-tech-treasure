import { createFileRoute } from "@tanstack/react-router";

import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { products } from "@/lib/products";

const description = "Browse every TIMEPRO smartwatch: Apex Pro, Pulse, Aura and Trail. Compare prices, offers and features.";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop Smartwatches — TIMEPRO" },
      { name: "description", content: description },
      { property: "og:title", content: "Shop Smartwatches — TIMEPRO" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Shop,
});

function Shop() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="max-w-2xl">
        <p className="animate-fade-up text-xs font-semibold uppercase tracking-[0.2em] text-primary-glow">Shop</p>
        <h1 className="animate-fade-up mt-3 text-4xl font-bold sm:text-5xl" style={{ animationDelay: "100ms" }}>
          The TIMEPRO collection
        </h1>
        <p className="animate-fade-up mt-4 text-lg text-muted-foreground" style={{ animationDelay: "200ms" }}>
          Four watches, each built for a different kind of day.
        </p>
      </div>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((p, i) => (
          <Reveal key={p.slug} delay={i * 90}>
            <ProductCard product={p} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
