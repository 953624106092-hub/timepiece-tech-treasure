import { Link } from "@tanstack/react-router";

import { Logo } from "@/components/logo";
import { products } from "@/lib/products";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Smartwatches designed to keep up with every hour of your day.
          </p>
        </div>
        <nav aria-label="Watches">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-foreground">Watches</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            {products.map((p) => (
              <li key={p.slug}>
                <Link to="/product/$slug" params={{ slug: p.slug }} className="transition-colors hover:text-foreground">
                  {p.name.replace("TIMEPRO ", "")}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Company">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-foreground">Company</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li><Link to="/shop" className="transition-colors hover:text-foreground">Shop</Link></li>
            <li><Link to="/about" className="transition-colors hover:text-foreground">About Us</Link></li>
            <li><Link to="/contact" className="transition-colors hover:text-foreground">Contact Us</Link></li>
            <li><Link to="/cart" className="transition-colors hover:text-foreground">Cart</Link></li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        © 2026 TIMEPRO. All rights reserved.
      </div>
    </footer>
  );
}
