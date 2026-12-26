import { describe, expect, it } from "vitest";

import { addLine, cartTotals, discountPercent, MAX_QTY, removeLine, setLineQty } from "@/lib/cart-math";

describe("discountPercent", () => {
  it("rounds the saving against the original price", () => {
    expect(discountPercent(24999, 32999)).toBe(24);
    expect(discountPercent(750, 1000)).toBe(25);
  });

  it("is zero when there is no saving", () => {
    expect(discountPercent(1000, 1000)).toBe(0);
    expect(discountPercent(1200, 1000)).toBe(0);
  });
});

describe("cart lines", () => {
  it("adds a new watch and merges repeats into one line", () => {
    const once = addLine([], "apex-pro", 1);
    const twice = addLine(once, "apex-pro", 2);
    expect(twice).toEqual([{ slug: "apex-pro", qty: 3 }]);
  });

  it("keeps quantity between 1 and the maximum", () => {
    const lines = [{ slug: "pulse", qty: 2 }];
    expect(setLineQty(lines, "pulse", 0)[0]?.qty).toBe(1);
    expect(setLineQty(lines, "pulse", 99)[0]?.qty).toBe(MAX_QTY);
  });

  it("removes a line", () => {
    expect(removeLine([{ slug: "a", qty: 1 }, { slug: "b", qty: 1 }], "a")).toEqual([{ slug: "b", qty: 1 }]);
  });
});

describe("cartTotals", () => {
  it("sums price, original price, savings and item count", () => {
    const totals = cartTotals([
      { price: 24999, mrp: 32999, qty: 2 },
      { price: 12999, mrp: 16999, qty: 1 },
    ]);
    expect(totals).toEqual({ subtotal: 62997, mrpTotal: 82997, savings: 20000, count: 3 });
  });
});
