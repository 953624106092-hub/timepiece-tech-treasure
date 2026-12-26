export const MAX_QTY = 10;

export type CartLine = { slug: string; qty: number };
export type PricedLine = { price: number; mrp: number; qty: number };

/** Whole-number percentage saved against the original price. */
export function discountPercent(price: number, mrp: number): number {
  if (mrp <= 0 || price >= mrp) return 0;
  return Math.round(((mrp - price) / mrp) * 100);
}

function clampQty(qty: number): number {
  return Math.min(MAX_QTY, Math.max(1, Math.floor(qty)));
}

export function addLine(lines: CartLine[], slug: string, qty = 1): CartLine[] {
  const existing = lines.find((l) => l.slug === slug);
  if (!existing) return [...lines, { slug, qty: clampQty(qty) }];
  return lines.map((l) => (l.slug === slug ? { slug, qty: clampQty(l.qty + qty) } : l));
}

export function setLineQty(lines: CartLine[], slug: string, qty: number): CartLine[] {
  return lines.map((l) => (l.slug === slug ? { slug, qty: clampQty(qty) } : l));
}

export function removeLine(lines: CartLine[], slug: string): CartLine[] {
  return lines.filter((l) => l.slug !== slug);
}

export function cartTotals(lines: PricedLine[]) {
  const subtotal = lines.reduce((sum, l) => sum + l.price * l.qty, 0);
  const mrpTotal = lines.reduce((sum, l) => sum + l.mrp * l.qty, 0);
  const count = lines.reduce((sum, l) => sum + l.qty, 0);
  return { subtotal, mrpTotal, savings: mrpTotal - subtotal, count };
}
