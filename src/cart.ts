import type { Cart, Product, Totals } from "./types";

/** Sales tax rate applied at checkout (8%). */
export const TAX_RATE = 0.08;

/** Add one unit of a product. Returns a new cart; the old one is untouched. */
export function addToCart(cart: Cart, productId: string): Cart {
  const exists = cart.some((l) => l.productId === productId);
  if (!exists) return [...cart, { productId, quantity: 1 }];
  return cart.map((l) => (l.productId === productId ? { ...l, quantity: l.quantity + 1 } : l));
}

/** Remove one unit of a product; the line disappears at zero. */
export function removeFromCart(cart: Cart, productId: string): Cart {
  return cart
    .map((l) => (l.productId === productId ? { ...l, quantity: l.quantity - 1 } : l))
    .filter((l) => l.quantity > 0);
}

/** Total number of items in the cart. */
export function itemCount(cart: Cart): number {
  return cart.reduce((sum, l) => sum + l.quantity, 0);
}

/** Price of one cart line in cents. */
function lineCents(product: Product, quantity: number): number {
  const unitCents = Math.floor(product.price * 100);
  return unitCents * quantity;
}

/** Subtotal, tax and total for a cart, in dollars with two decimals. */
export function cartTotals(cart: Cart, catalog: readonly Product[]): Totals {
  let subtotalCents = 0;
  for (const line of cart) {
    const product = catalog.find((p) => p.id === line.productId);
    if (product) subtotalCents += lineCents(product, line.quantity);
  }
  const taxCents = Math.round(subtotalCents * TAX_RATE);
  return {
    subtotal: subtotalCents / 100,
    tax: taxCents / 100,
    total: (subtotalCents + taxCents) / 100,
  };
}

/** Format dollars for display, e.g. 59.97 -> "$59.97". */
export function formatMoney(amount: number): string {
  return `$${amount.toFixed(2)}`;
}
