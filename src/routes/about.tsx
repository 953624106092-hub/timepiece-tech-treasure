import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Gem, HeartPulse, Leaf } from "lucide-react";

import aboutStudio from "@/assets/about-studio.jpg";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";

const description = "TIMEPRO makes smartwatches that balance watchmaking craft with useful technology. Learn what drives us.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — TIMEPRO" },
      { name: "description", content: description },
      { property: "og:title", content: "About Us — TIMEPRO" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const values = [
  { icon: Gem, title: "Craft first", body: "Titanium, sapphire and steel, finished to the standard of a traditional watch." },
  { icon: HeartPulse, title: "Useful, not noisy", body: "Features earn their place by helping you move, rest and focus better." },
  { icon: Leaf, title: "Made to last", body: "Long battery life and durable materials, so one watch serves you for years." },
];

function About() {
  return (
    <>
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
        <div>
          <p className="animate-fade-up text-xs font-semibold uppercase tracking-[0.2em] text-primary-glow">About Us</p>
          <h1 className="animate-fade-up mt-3 text-4xl font-bold leading-tight sm:text-6xl" style={{ animationDelay: "100ms" }}>
            Technology that <span className="text-gradient-primary">respects your time.</span>
          </h1>
          <p className="animate-fade-up mt-6 text-lg leading-relaxed text-muted-foreground" style={{ animationDelay: "200ms" }}>
            TIMEPRO began with a simple idea: a smartwatch should feel like a watch first. Something you are proud to
            wear, that works quietly in the background and never asks for more attention than it deserves.
          </p>
          <p className="animate-fade-up mt-4 text-lg leading-relaxed text-muted-foreground" style={{ animationDelay: "300ms" }}>
            Every model in our collection is shaped around a way of living, whether that is training, travelling,
            exploring or simply getting through a busy week.
          </p>
        </div>
        <div className="animate-fade-up relative" style={{ animationDelay: "200ms" }}>
          <div className="animate-glow-pulse pointer-events-none absolute -inset-6 rounded-full bg-primary/25 blur-3xl" />
          <img
            src={aboutStudio}
            alt="Smartwatch parts and tools laid out on a designer's workbench"
            width={1472}
            height={1104}
            fetchPriority="high"
            className="relative aspect-4/3 w-full rounded-3xl border border-border object-cover"
          />
        </div>
      </section>

      <section className="bg-paper text-paper-foreground">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">What we believe</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Three principles behind every watch.</h2>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 90}>
                <div className="h-full rounded-3xl border border-paper-border p-7">
                  <div className="grid size-12 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground">
                    <v.icon className="size-5" />
                  </div>
                  <h3 className="mt-5 text-xl font-semibold">{v.title}</h3>
                  <p className="mt-2 leading-relaxed text-paper-muted">{v.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <Reveal>
          <h2 className="text-3xl font-bold sm:text-4xl">See what we've built.</h2>
          <p className="mt-4 text-lg text-muted-foreground">Explore the collection, or tell us what you're looking for.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild variant="glow" size="xl">
              <Link to="/shop">
                Shop watches <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="glass" size="xl">
              <Link to="/contact">Contact us</Link>
            </Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
