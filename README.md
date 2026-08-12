# Collector's Hub

A responsive web app for collectors with three modules: a **Marketplace** to browse and buy collectibles, a **Community** feed to share finds, and **My Collection** to track owned / wishlist / selling items.

Built as a React Developer internship assignment with mock data (no backend required).

## Tech stack

- **React 19** + **TypeScript** (strict, `verbatimModuleSyntax`)
- **Vite** for dev/build, **React Router v7** for routing
- Custom UI kit (no component library) — buttons, modals, toasts, skeletons, search bar, cards
- Persistence via `localStorage` / `sessionStorage`

## Setup

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
npm run lint     # oxlint
npm run preview  # serve the production build
```

## How the demo data works

There is no server. `src/data/api.ts` is a **mock API layer** that:

- returns data after a randomized network delay (450–950 ms) so loading states are visible,
- fails randomly (~6–10% of calls) so error states and retry work,
- paginates results so **infinite scrolling** works, and
- supports search, filtering and sorting "server-side".

## Features

### Marketplace
- Browse listings, search by title/seller/location (debounced), filter by category & condition, sort by newest/price
- Product details page with seller card, tags, related items, and "added to marketplace" date
- Add item to a collection or wishlist right from cards, details, and related items
- Infinite scroll with skeleton loaders while fetching

### Community
- Post feed with likes, comments, category chips, debounced search
- Like / save posts with **optimistic UI** + persistence
- Quick-view modal from the feed, full post page with comment threads

### My Collection
- Three tabs: Owned, Wishlist, Selling (with live counts)
- Search, category filter, sort by date / estimated value / title
- Remove (with a two-step "Confirm?" button so nothing is deleted by accident) and **move between collections**
- Seeded with a few items so it feels alive on first visit; empty states guide the user when cleared
- Collection stats: items shown + total estimated value (deterministic mock figures, clearly labeled as such)

## Logical requirements handled

- **Duplicate protection** — an item can only live in one collection; adding it again shows an error toast and the modal explains it and offers to **move** it
- **Empty states** — per-collection ("Your owned collection is empty" + CTA to the marketplace) and for no-search-results (with a "clear filters" action)
- **Missing images** — every image goes through a `SmartImage` that swaps in a branded placeholder on failure
- **Filters survive navigation** — marketplace/community filter state lives in a context backed by `sessionStorage`
- **Loading indicators** — skeleton loaders for grids/details, spinners for pagination and buttons
- **Error states** — mock API occasionally fails; every page shows an error card with retry
- **Feedback** — global toast system for add / remove / move / like / save actions
- **Incomplete data** — products/posts with missing fields are skipped defensively (e.g. unknown product ids in a collection)

## Design decisions & assumptions

- **One membership per item.** Owned / Wishlist / Selling are treated as mutually exclusive states, which makes "moving" a first-class action and keeps the data model clean. Same-collection duplicates are always prevented.
- **Custom CSS instead of a UI library.** Full control, zero runtime CSS-in-JS cost, and the same design-language components everywhere. Theming uses CSS variables; dark mode respects the OS preference and is togglable, persisted in `localStorage`.
- **Estimated values are playful mock figures** derived deterministically from listing price (±3%, collection-specific factor) — not financial advice.
- **Mock API failure rate is intentional** — it exercises the error/retry paths. Retry is one click.
- Likes/saves/wishlist/collections are stored client-side only (no auth, per assignment).
- Images come from [picsum.photos](https://picsum.photos) / [pravatar.cc](https://pravatar.cc) (placeholder services) — they are loaded lazily.

## Bonus features implemented

- Infinite scrolling (marketplace + community)
- Dark mode (respects system, persisted)
- Skeleton loaders (grid, feed, details)
- Favorites (wishlist = marketplace heart, saved = community bookmark)
- Lazy-loaded images + fade-in on load
- LocalStorage persistence (collections, likes, saves, theme, active tab)
- Debounced search everywhere
- Optimistic like/save updates
- Toast notifications, keyboard-dismissible modals (`Esc`), accessible a11y attributes
- Responsive layouts: mobile hamburger nav, fluid grids, no horizontal scroll

## Project structure

```
src/
├── components/
│   ├── common/        # Button, SearchBar, EmptyState, Loading, ErrorState,
│   │                  # Modal, Skeleton, SmartImage, Badge, Toaster, Icons
│   ├── marketplace/   # ProductCard, ProductGrid, FilterBar, ProductModal
│   ├── community/     # PostCard, PostGrid, PostModal
│   └── collection/    # CollectionCard, CollectionTabs, MoveItemModal
├── context/           # Collection, Community (likes/saves), Filters, Theme, Toast
├── data/              # mock products, posts, and the simulated fetch API
├── hooks/             # useLocalStorage, useDebounce
├── layouts/           # DashboardLayout (header/nav/footer shell)
├── pages/             # Marketplace, ProductDetails, Community, PostDetails, Collection
├── types/             # shared TypeScript types
├── utils/             # formatting helpers (price, dates, estimated value)
├── App.tsx            # providers + routes
└── index.css          # design tokens + all styles (light/dark)
```