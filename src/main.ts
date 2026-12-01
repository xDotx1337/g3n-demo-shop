import { addToCart, cartTotals, formatMoney, itemCount, removeFromCart } from "./cart";
import { findProduct, products } from "./catalog";
import type { Cart } from "./types";

let cart: Cart = [];

function el<T extends HTMLElement>(id: string): T {
  const node = document.getElementById(id);
  if (!node) throw new Error(`Missing element #${id}`);
  return node as T;
}

function productItem(name: string, description: string, price: number, onAdd: () => void): HTMLLIElement {
  const li = document.createElement("li");
  li.className = "product";
  const title = document.createElement("h3");
  title.textContent = name;
  const text = document.createElement("p");
  text.textContent = description;
  const cost = document.createElement("strong");
  cost.textContent = formatMoney(price);
  const add = document.createElement("button");
  add.type = "button";
  add.textContent = "Add to cart";
  add.addEventListener("click", onAdd);
  li.append(title, text, cost, add);
  return li;
}

function renderProducts(): void {
  el("products").replaceChildren(
    ...products.map((p) =>
      productItem(p.name, p.description, p.price, () => {
        cart = addToCart(cart, p.id);
        renderCart();
      }),
    ),
  );
}

function renderCart(): void {
  el("cart-lines").replaceChildren(
    ...cart.map((l) => {
      const product = findProduct(products, l.productId);
      const li = document.createElement("li");
      li.textContent = `${l.quantity} x ${product?.name ?? l.productId} `;
      const remove = document.createElement("button");
      remove.type = "button";
      remove.textContent = "Remove one";
      remove.addEventListener("click", () => {
        cart = removeFromCart(cart, l.productId);
        renderCart();
      });
      li.append(remove);
      return li;
    }),
  );
  const totals = cartTotals(cart, products);
  el("cart-count").textContent = String(itemCount(cart));
  el("subtotal").textContent = formatMoney(totals.subtotal);
  el("tax").textContent = formatMoney(totals.tax);
  el("total").textContent = formatMoney(totals.total);
}

renderProducts();
renderCart();
