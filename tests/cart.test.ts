import { describe, expect, it } from "vitest";
import { addToCart, cartTotals, formatMoney, itemCount, removeFromCart, TAX_RATE } from "../src/cart";
import type { Product } from "../src/types";

const catalog: Product[] = [
  { id: "a", name: "Candle", price: 12.5, description: "" },
  { id: "b", name: "Scarf", price: 34, description: "" },
];

describe("cart", () => {
  it("adds a new product with quantity 1", () => {
    expect(addToCart([], "a")).toEqual([{ productId: "a", quantity: 1 }]);
  });

  it("increments the quantity of a product already in the cart", () => {
    const cart = addToCart(addToCart([], "a"), "a");
    expect(cart).toEqual([{ productId: "a", quantity: 2 }]);
  });

  it("does not change the original cart", () => {
    const original = [{ productId: "a", quantity: 1 }];
    addToCart(original, "a");
    expect(original).toEqual([{ productId: "a", quantity: 1 }]);
  });

  it("removes one unit and drops the line at zero", () => {
    const cart = [{ productId: "a", quantity: 2 }];
    expect(removeFromCart(cart, "a")).toEqual([{ productId: "a", quantity: 1 }]);
    expect(removeFromCart(removeFromCart(cart, "a"), "a")).toEqual([]);
  });

  it("counts all items", () => {
    expect(itemCount([{ productId: "a", quantity: 2 }, { productId: "b", quantity: 1 }])).toBe(3);
  });
});

describe("cartTotals", () => {
  it("is zero for an empty cart", () => {
    expect(cartTotals([], catalog)).toEqual({ subtotal: 0, tax: 0, total: 0 });
  });

  it("adds tax to the subtotal", () => {
    const totals = cartTotals([{ productId: "b", quantity: 1 }], catalog);
    expect(totals.subtotal).toBe(34);
    expect(totals.tax).toBe(2.72);
    expect(totals.total).toBe(36.72);
    expect(TAX_RATE).toBe(0.08);
  });

  it("sums several lines", () => {
    const totals = cartTotals(
      [{ productId: "a", quantity: 2 }, { productId: "b", quantity: 1 }],
      catalog,
    );
    expect(totals.subtotal).toBe(59);
  });

  it("ignores products that are not in the catalog", () => {
    expect(cartTotals([{ productId: "zzz", quantity: 3 }], catalog).total).toBe(0);
  });
});

describe("formatMoney", () => {
  it("shows two decimals with a dollar sign", () => {
    expect(formatMoney(59.97)).toBe("$59.97");
    expect(formatMoney(5)).toBe("$5.00");
  });
});
