# Personal Finance App

A personal finance dashboard for tracking transactions, budgets, savings pots and recurring bills. It's built with React 19 and TypeScript, and it's backed by a FastAPI + PostgreSQL API.

**Live app:** https://finance-app-eight-beta-54.vercel.app
**Backend repo:** [Finance-app_backend](https://github.com/VicTyslenko/Finance-app_backend)

## Features

- **Overview:** current balance, income and expenses, a budget doughnut chart, pots, the latest transactions and a recurring bills summary. Each section has a link to its full page.
- **Transactions:** a paginated table with search, sorting (latest, oldest, A–Z, Z–A, highest, lowest) and a category filter.
- **Budgets:** create, edit and delete monthly budgets per category. Each one shows spending progress and its latest transactions.
- **Pots:** create, edit and delete savings pots, and move money between your balance and a pot.
- **Recurring bills:** a table of bills with their paid, upcoming and due-soon status, plus summary cards.
- **Shareable URLs:** the current page, search, sorting, filter and table page are kept in URL query parameters, so a refresh or a shared link opens the same view.

## Tech stack

| Area | Choice |
| --- | --- |
| UI | React 19, TypeScript |
| Build tool | Vite |
| Styling | Tailwind CSS v4 |
| Server state | TanStack Query (React Query) |
| Client state | Zustand (modals) |
| Tables | TanStack Table |
| Forms | React Hook Form + Zod |
| Charts | Apache ECharts |
| Routing | React Router (URL query parameters) |
| Notifications | React Toastify |
| Linting | Oxlint + ESLint |
| Package manager | pnpm |
| Hosting | Vercel |

## Getting started

### Prerequisites

- Node.js 20.19+ or 22.12+ (required by Vite)
- pnpm
- The [backend API](https://github.com/VicTyslenko/Finance-app_backend) running locally, or the deployed one

### 1. Install dependencies

```bash
pnpm install
```

### 2. Configure the environment

Create a `.env` file in the project root:

```env
VITE_API_URL=http://localhost:8000
VITE_PROD_API_URL=https://finance-app-backend-tyt3.onrender.com
```

| Variable | Used when |
| --- | --- |
| `VITE_API_URL` | Running `pnpm dev` (development mode) |
| `VITE_PROD_API_URL` | Running a production build (`pnpm build` and the Vercel deploy) |

[src/shared/config.ts](src/shared/config.ts) picks the right one based on Vite's `MODE`. On Vercel, set `VITE_PROD_API_URL` in the project's environment variables.

> **Note:** The backend only accepts requests from `http://localhost:5173` and the deployed site (CORS). Keep the dev server on the default port.

### 3. Run it

```bash
pnpm dev
```

Then open http://localhost:5173.

## Scripts

| Command | What it does |
| --- | --- |
| `pnpm dev` | Start the Vite dev server with hot reload |
| `pnpm build` | Type-check with `tsc`, then build for production into `dist/` |
| `pnpm preview` | Serve the production build locally |
| `pnpm lint` | Run Oxlint, then ESLint |
| `pnpm lint:fix` | Run ESLint and fix what it can automatically |

## Project structure

The code is split into layers. Each layer only imports from the layers below it:

```
src/
├── app/          # App shell: providers (React Query, toasts), layout, page switching
├── pages/        # One folder per page: overview, transactions, budgets, pots, recurring-bills
├── widgets/      # Larger standalone UI blocks used across pages (navbar)
├── entities/     # One folder per backend resource: API calls, React Query hooks, types
└── shared/       # API client, config, reusable components, formatting helpers, types
```

### Entities

Each resource in `src/entities/` (users, transactions, budgets, pots, recurring-bills, counterparties) has the same layout:

```
entities/pots/
├── api/pots.ts      # Functions that call the API through the shared client
├── potsPaths.ts     # Builds the endpoint URLs
├── hooks.ts         # useGetPots, useCreatePot, usePotDeposit, ... (React Query)
└── models.ts        # Request and response types
```

Components never call `fetch` directly. They use the hooks from `entities`.

### Pages

Each page folder holds the page component plus its own `components/`, and keeps the logic in separate files:

| File | Contains |
| --- | --- |
| `hooks.ts` | Page logic: derived data, handlers |
| `models.ts` | TypeScript types |
| `data.ts` | Static data and constants |
| `lib.ts` | Pure helper functions |
| `validation.ts` | Zod schemas for forms |

## How it works

### Data fetching

- **API client:** [src/shared/client.ts](src/shared/client.ts) is a small typed wrapper around `fetch` (`api.get`, `api.post`, `api.put`, `api.delete`). It adds the base URL, serialises JSON bodies and handles `204 No Content`. For failed responses it throws an `ApiError` that carries the HTTP status and the backend's `detail` message.
- **Caching:** queries use keys such as `["pots", user_id]`. After a create, update, delete, deposit or withdrawal, the related queries are invalidated and fetched again, so the UI always matches the server.

### Navigation

There's a single route. The active page is read from the `?page=` query parameter (`overview`, `transactions`, `budgets`, `pots`, `bills`), and the navbar tabs update it. Each table keeps its search, sorting, filter and page number (`query`, `sortby`, `category`, `step`) in the URL too.

### Forms and modals

Forms use React Hook Form with Zod schemas. A single Zustand store controls the shared modal and its mode (`new`, `edit`, `add money`, `withdraw`), so one form component can handle both creating and editing.

## Current limitations

- **No authentication yet:** the app always shows the data of a single demo user.
- **No automated tests yet.**
