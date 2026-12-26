import { createFileRoute, Link } from "@tanstack/react-router";
import { Activity, ArrowRight, BatteryCharging, Droplets, MapPin, Quote } from "lucide-react";

import heroWatch from "@/assets/hero-watch.jpg";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { Stars } from "@/components/stars";
import { Button } from "@/components/ui/button";
import { discountPercent } from "@/lib/cart-math";
import { formatPrice, products } from "@/lib/products";

const description =
  "TIMEPRO smartwatches pair titanium and steel craftsmanship with bright AMOLED displays, multi-day battery and all-day health tracking.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TIMEPRO — Premium Smartwatches" },
      { name: "description", content: description },
      { property: "og:title", content: "TIMEPRO — Premium Smartwatches" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const features = [
  { icon: Activity, title: "Health, around the clock", body: "Heart rate, blood oxygen, sleep and stress, tracked quietly in the background." },
  { icon: BatteryCharging, title: "Days, not hours", body: "Up to two weeks between charges, so the charger stays at home." },
  { icon: MapPin, title: "Precise GPS", body: "Dual-band positioning and offline maps keep you on route without your phone." },
  { icon: Droplets, title: "Ready for water", body: "Swim-proof cases that shrug off rain, sweat and pool sessions." },
];

function Index() {
  const flagship = products[0];
  const featuredReviews = products.flatMap((p) => {
    const review = p.reviews[0];
    return review ? [{ review, product: p.name.replace("TIMEPRO ", "") }] : [];
  });

  return (
    <>
      <section className="relative isolate flex min-h-[min(calc(100svh-4rem),50rem)] items-end overflow-hidden md:items-center">
        <img
          src={heroWatch}
          alt="TIMEPRO Apex Pro smartwatch glowing blue against a black background"
          width={1792}
          height={1008}
          fetchPriority="high"
          className="animate-hero-drift absolute inset-0 -z-20 size-full object-cover object-[78%_30%] md:object-[70%_center]"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-background via-background/70 to-transparent md:bg-linear-to-r md:from-background md:via-background/60" />
        <div className="mx-auto w-full max-w-7xl px-4 pb-14 pt-[min(46svh,24rem)] sm:px-6 md:py-24 lg:px-8">
          <div className="max-w-xl">
            <p className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-primary-glow">
              <span className="animate-glow-pulse size-1.5 rounded-full bg-primary-glow" />
              New · Apex Pro
            </p>
            <h1 className="animate-fade-up mt-6 text-5xl font-bold leading-[1.05] sm:text-6xl lg:text-7xl" style={{ animationDelay: "120ms" }}>
              Time, <span className="text-gradient-primary">perfected.</span>
            </h1>
            <p className="animate-fade-up mt-6 max-w-md text-lg leading-relaxed text-muted-foreground" style={{ animationDelay: "240ms" }}>
              Smartwatches crafted in titanium and steel, with displays that glow and batteries that last all week.
            </p>
            <div className="animate-fade-up mt-9 flex flex-wrap gap-3" style={{ animationDelay: "360ms" }}>
              <Button asChild variant="glow" size="xl">
                <Link to="/shop">
                  Shop watches <ArrowRight />
                </Link>
              </Button>
              {flagship && (
                <Button asChild variant="glass" size="xl">
                  <Link to="/product/$slug" params={{ slug: flagship.slug }}>
                    Meet Apex Pro
                  </Link>
                </Button>
              )}
            </div>
            {flagship && (
              <p className="animate-fade-up mt-8 text-sm text-muted-foreground" style={{ animationDelay: "480ms" }}>
                Apex Pro from <span className="font-semibold text-foreground">{formatPrice(flagship.price)}</span>{" "}
                <span className="line-through">{formatPrice(flagship.mrp)}</span>{" "}
                <span className="font-semibold text-primary-glow">· save {discountPercent(flagship.price, flagship.mrp)}%</span>
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card/40">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            { value: "2,000 nits", label: "Peak brightness" },
            { value: "14 days", label: "Longest battery" },
            { value: "120+", label: "Workout modes" },
            { value: "10 ATM", label: "Water resistance" },
          ].map((s, i) => (
            <Reveal key={s.label} delay={i * 80} className="py-8 text-center">
              <div className="font-display text-2xl font-bold sm:text-3xl">{s.value}</div>
              <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-glow">The collection</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Four watches. One standard.</h2>
          </div>
          <Link to="/shop" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-glow hover:text-foreground">
            View all <ArrowRight className="size-4" />
          </Link>
        </Reveal>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p, i) => (
            <Reveal key={p.slug} delay={i * 90}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </section>

      {flagship && (
        <section className="relative overflow-hidden border-y border-border bg-card/40">
          <div className="animate-glow-pulse pointer-events-none absolute -left-40 top-1/2 size-[32rem] -translate-y-1/2 rounded-full bg-primary/25 blur-3xl" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-28">
            <Reveal>
              <img
                src={flagship.images[1]?.src}
                alt={flagship.images[1]?.alt ?? flagship.name}
                loading="lazy"
                width={1024}
                height={1024}
                className="aspect-square w-full rounded-3xl border border-border object-cover shadow-glow"
              />
            </Reveal>
            <Reveal delay={120}>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-glow">Flagship</p>
              <h2 className="mt-3 text-3xl font-bold sm:text-5xl">Apex Pro</h2>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground">{flagship.description}</p>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {flagship.highlights.map((h) => (
                  <li key={h} className="rounded-2xl border border-border bg-background/60 px-4 py-3 text-sm font-medium">
                    {h}
                  </li>
                ))}
              </ul>
              <div className="mt-9 flex flex-wrap items-center gap-5">
                <Button asChild variant="glow" size="xl">
                  <Link to="/product/$slug" params={{ slug: flagship.slug }}>
                    View Apex Pro <ArrowRight />
                  </Link>
                </Button>
                <div>
                  <span className="text-2xl font-bold">{formatPrice(flagship.price)}</span>{" "}
                  <span className="text-muted-foreground line-through">{formatPrice(flagship.mrp)}</span>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-glow">Why TIMEPRO</p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Everything you need on your wrist, nothing you don't.</h2>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 90}>
              <div className="h-full rounded-3xl border border-border bg-card p-6 transition-colors duration-300 hover:border-primary/50">
                <div className="grid size-12 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-glow">
                  <f.icon className="size-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-paper text-paper-foreground">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Customer reviews</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Worn daily. Rated highly.</h2>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {featuredReviews.map(({ review, product }, i) => (
              <Reveal key={review.name} delay={i * 90}>
                <figure className="flex h-full flex-col rounded-3xl border border-paper-border bg-paper p-6 shadow-sm">
                  <Quote className="size-6 text-primary" aria-hidden />
                  <Stars rating={review.rating} className="mt-4" />
                  <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-paper-muted">“{review.body}”</blockquote>
                  <figcaption className="mt-5 border-t border-paper-border pt-4 text-sm">
                    <div className="font-semibold">{review.name}</div>
                    <div className="text-paper-muted">
                      {review.city} · {product}
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-primary px-6 py-16 text-center text-primary-foreground shadow-glow sm:px-12">
            <h2 className="mx-auto max-w-2xl text-3xl font-bold sm:text-5xl">Find the watch that fits your day.</h2>
            <p className="mx-auto mt-4 max-w-md text-primary-foreground/85">Compare all four models and pick yours.</p>
            <Button asChild size="xl" className="mt-8 rounded-full bg-background font-semibold text-foreground hover:bg-background/85">
              <Link to="/shop">
                Shop the collection <ArrowRight />
              </Link>
            </Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
