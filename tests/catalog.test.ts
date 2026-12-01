import { describe, expect, it } from "vitest";
import { findProduct, products } from "../src/catalog";

describe("catalog", () => {
  it("loads products from the JSON file", () => {
    expect(products.length).toBeGreaterThan(0);
  });

  it("has unique ids and positive prices", () => {
    const ids = products.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(products.every((p) => p.price > 0)).toBe(true);
  });

  it("finds a product by id", () => {
    expect(findProduct(products, "mug-01")?.name).toBe("Blue Ceramic Mug");
    expect(findProduct(products, "nope")).toBeUndefined();
  });
});
