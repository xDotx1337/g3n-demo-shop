# Acme Shop

A tiny online shop for hand-made goods: a storefront with a product list, a cart and a
checkout total with tax. It is sample material for G3n Dash demos, so it is small on purpose.
Agents should be able to read it and change it in a few minutes.

Stack: TypeScript, Vite (vanilla, no framework), Vitest. Node 22.

## Run

```bash
npm ci
npm run dev        # http://localhost:5173
npm run build      # production build into dist/
```

## Test

```bash
npm run typecheck  # tsc --noEmit
npm test           # vitest, runs in a few seconds
```

CI (`.github/workflows/ci.yml`) runs install, typecheck and tests on every push and pull request.
A change is ready when both commands pass locally.

## Code layout

| Path | What it is |
| --- | --- |
| `data/products.json` | The product list (id, name, price in dollars, description). |
| `src/types.ts` | `Product`, `CartLine`, `Cart`, `Totals`. |
| `src/catalog.ts` | Loads the products and finds one by id. |
| `src/cart.ts` | Pure cart logic: add, remove, count, totals with tax, money formatting. |
| `src/main.ts` | The browser UI. Renders products and the cart. Keep logic out of it. |
| `index.html`, `src/style.css` | The page and its styles. |
| `tests/` | Vitest tests, one file per module in `src/`. |

## Conventions

- Small pull requests: one issue, one change.
- Every change comes with a test. Bug fixes start with a test that fails.
- Put logic in pure functions in `src/` (not in `main.ts`) so it can be tested without a browser.
- Cart functions never mutate their input; they return a new value.
- Prices in `data/products.json` are in dollars. Money shown to the user goes through `formatMoney`.
- Keep dependencies as they are. Do not add a framework.
- Commit messages follow conventional commits (`feat:`, `fix:`, `test:`, `docs:`).

## Issues

Issues labelled `g3n` are picked up by G3n Dash and turned into cards.
