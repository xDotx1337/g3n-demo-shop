/** A product in the catalog. `price` is in dollars. */
export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
}

/** One line of the cart: a product id and how many of it. */
export interface CartLine {
  productId: string;
  quantity: number;
}

export type Cart = readonly CartLine[];

/** What the checkout shows. All amounts are in dollars. */
export interface Totals {
  subtotal: number;
  tax: number;
  total: number;
}
