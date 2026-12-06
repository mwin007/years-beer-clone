# Years Beer Clone

Full-stack clone of [yearsbeer.com](https://yearsbeer.com/) built with:

- **Next.js 16** (App Router, React 19, Turbopack)
- **Strict TypeScript** (`strict`, `noUncheckedIndexedAccess`, `noImplicitOverride`)
- **Tailwind CSS v4** (`@theme inline`) + **shadcn/ui** primitives
- **PostgreSQL** + **Drizzle ORM**

## Quick Start

1. **Install dependencies**
   ```bash
   pnpm install
   ```

2. **Configure environment**
   ```bash
   cp .env.example .env.local
   ```

3. **Start PostgreSQL** (via Docker or your local Postgres instance)
   ```bash
   docker compose up -d
   ```

4. **Push schema & seed catalog**
   ```bash
   pnpm db:push
   pnpm db:seed
   ```

5. **Run the dev server (Turbopack)**
   ```bash
   pnpm dev
   ```

Open [http://localhost:3000](http://localhost:3000).

## Included Features

- Announcement bar + sticky header with **Shop hover mega-menu**
- Live PostgreSQL-backed **Search dialog**
- Persistent **Slide-out Cart drawer** (`Sheet`) backed by HTTP-only cookie + PostgreSQL `carts` / `cart_items`
- Core 3-beer lineup (`Classic Pale`, `Original Pilsner`, `Belgian Wit`) with optimistic `Add To Cart` -> `Added` state
- Product Detail Pages (`/products/[slug]`) with **One-Time Purchase** vs. **Subscribe & Save 10% (Every 4 Weeks)** server-priced options
- Quote banner, infinite CSS marquee, value pillars, merch & Society of Leisure catalog, and React 19 `useActionState` 10%-off newsletter form
