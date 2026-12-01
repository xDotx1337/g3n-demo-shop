import productsData from "../data/products.json";
import type { Product } from "./types";

/** All products, loaded from data/products.json. */
export const products: readonly Product[] = productsData;

/** Find a product by id, or undefined if there is none. */
export function findProduct(list: readonly Product[], id: string): Product | undefined {
  return list.find((p) => p.id === id);
}
