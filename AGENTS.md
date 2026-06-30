# bookstore

## Cursor Cloud specific instructions

This branch's application is a client-only React + TypeScript single-page app located in the `bookstore/` subdirectory ("PageTurner" bookstore). There is no backend service; all book data is static (`bookstore/src/data/books.ts`) and the cart lives in React context.

### Services / commands

The app lives in `bookstore/`, so run npm scripts from there (or with `--prefix bookstore`). Standard scripts are defined in `bookstore/package.json`:

- Dev server: `npm run dev` (Vite, serves on `http://localhost:5173`).
- Build: `npm run build` (`tsc -b` then `vite build`).
- Lint: `npm run lint` (ESLint).
- Preview production build: `npm run preview`.

### Non-obvious notes

- Toolchain: Vite 8 requires Node >= 20.19 / >= 22.12; the VM's Node 22 satisfies this. Dependencies are installed with npm (a `package-lock.json` is committed).
- `npm run lint` currently reports 2 pre-existing lint errors (in `src/context/CartContext.tsx` and `src/pages/CatalogPage.tsx`). These are pre-existing in the codebase, not environment problems, so a non-zero lint exit is expected until the code is fixed.
- The Vite dev server binds to localhost only; pass `--host` if you need to expose it on the network.
- Note: other branches of this repo contain unrelated projects (e.g. a heavy Java Spring Boot backend on `master` that needs Kafka/RabbitMQ/RocketMQ/Zookeeper/Elasticsearch/Redis). This branch's setup covers only the `bookstore/` frontend.
