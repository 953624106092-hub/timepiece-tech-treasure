import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";
import { MAX_QTY } from "@/lib/cart-math";
import { formatPrice } from "@/lib/products";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your Cart — TIMEPRO" },
      { name: "description", content: "Review the TIMEPRO smartwatches in your cart." },
      { property: "og:title", content: "Your Cart — TIMEPRO" },
      { property: "og:description", content: "Review the TIMEPRO smartwatches in your cart." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { items, count, subtotal, mrpTotal, savings, setQty, remove } = useCart();
  const [checkoutNote, setCheckoutNote] = useState(false);

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-28 text-center">
        <div className="mx-auto grid size-20 place-items-center rounded-full bg-card text-primary-glow">
          <ShoppingBag className="size-8" />
        </div>
        <h1 className="mt-8 text-3xl font-bold">Your cart is empty</h1>
        <p className="mt-3 text-muted-foreground">Pick a watch and it will show up here.</p>
        <Button asChild variant="glow" size="xl" className="mt-8">
          <Link to="/shop">Shop watches</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <h1 className="text-4xl font-bold">Your cart</h1>
      <p className="mt-2 text-muted-foreground">
        {count} {count === 1 ? "item" : "items"}
      </p>

      <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <ul className="space-y-4">
          {items.map(({ product, qty }) => {
            const image = product.images[0];
            return (
              <li key={product.slug} data-testid={`cart-line-${product.slug}`} className="grid grid-cols-[6rem_minmax(0,1fr)] gap-4 rounded-3xl border border-border bg-card p-4 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-6">
                <Link to="/product/$slug" params={{ slug: product.slug }} className="overflow-hidden rounded-2xl">
                  {image && <img src={image.src} alt={image.alt} width={256} height={256} className="aspect-square w-full object-cover" />}
                </Link>
                <div className="flex min-w-0 flex-col">
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3">
                    <div className="min-w-0">
                      <h2 className="truncate text-lg font-semibold">
                        <Link to="/product/$slug" params={{ slug: product.slug }} className="hover:text-primary-glow">
                          {product.name}
                        </Link>
                      </h2>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {formatPrice(product.price)} <span className="line-through">{formatPrice(product.mrp)}</span>
                      </p>
                    </div>
                    <Button variant="ghost" size="icon" className="shrink-0 rounded-full text-muted-foreground hover:text-destructive" aria-label={`Remove ${product.name}`} onClick={() => remove(product.slug)}>
                      <Trash2 />
                    </Button>
                  </div>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
                    <div className="inline-flex items-center rounded-full border border-border">
                      <Button variant="ghost" size="icon" className="rounded-full" aria-label={`Decrease quantity of ${product.name}`} disabled={qty <= 1} onClick={() => setQty(product.slug, qty - 1)}>
                        <Minus />
                      </Button>
                      <span className="w-8 text-center text-sm font-semibold">{qty}</span>
                      <Button variant="ghost" size="icon" className="rounded-full" aria-label={`Increase quantity of ${product.name}`} disabled={qty >= MAX_QTY} onClick={() => setQty(product.slug, qty + 1)}>
                        <Plus />
                      </Button>
                    </div>
                    <span className="text-lg font-bold">{formatPrice(product.price * qty)}</span>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <aside className="h-fit rounded-3xl border border-border bg-card p-6 lg:sticky lg:top-24">
          <h2 className="text-xl font-semibold">Order summary</h2>
          <dl className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Price ({count} {count === 1 ? "item" : "items"})</dt>
              <dd>{formatPrice(mrpTotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Discount</dt>
              <dd className="font-medium text-primary-glow" data-testid="cart-savings">− {formatPrice(savings)}</dd>
            </div>
            <div className="flex justify-between border-t border-border pt-4 text-lg font-bold">
              <dt>Total</dt>
              <dd data-testid="cart-total">{formatPrice(subtotal)}</dd>
            </div>
          </dl>
          <Button variant="glow" size="xl" className="mt-6 h-14 w-full" onClick={() => setCheckoutNote(true)}>
            Proceed to checkout
          </Button>
          {checkoutNote && (
            <p role="status" className="mt-4 rounded-2xl border border-primary/40 bg-primary/10 p-4 text-sm leading-relaxed">
              Online payment isn't switched on yet. To place this order, please{" "}
              <Link to="/contact" className="font-semibold text-primary-glow underline underline-offset-4">
                contact us
              </Link>
              .
            </p>
          )}
          <Link to="/shop" className="mt-4 block text-center text-sm text-muted-foreground hover:text-foreground">
            Continue shopping
          </Link>
        </aside>
      </div>
    </div>
  );
}
