## Invoice App with API Auth

Full‑stack Next.js application featuring authentication, a dashboard, and an inventory module (CRUD) backed by a REST API. Built with TypeScript, React 19, Next.js App Router, Tailwind CSS v4, Flowbite UI, SWR for data fetching, React Hook Form, and Zustand for client state.

### Features

- Home page (`/`) with landing page content
- Company page (`/company`) with company information
- Authentication: login/register against external API (`NEXT_PUBLIC_API_URL`)
- Protected dashboard (`/dashboard`) with sidebar
- Inventory management: list, create, edit, delete products
- Forms with validation via React Hook Form
- Token persistence using Zustand + localStorage
- Optimistic UI & revalidation with SWR
- Top loading bar for route transitions
- Toast notifications via React Hot Toast

### Tech Stack

- Next.js 16 (App Router) + TypeScript
- React 19, SWR, React Hook Form, Zustand
- Tailwind CSS v4, Flowbite, Flowbite React
- React Hot Toast (notifications), Lucide React (icons)
- Lodash (utility functions)
- ESLint (Next config)

## Getting Started

### Prerequisites

- Node.js 18+ (or Bun)
- Package manager: npm, pnpm, yarn, or bun

### Installation

```bash
# install deps (choose one)
npm install
# pnpm install
# yarn
# bun install
```

### Environment

Create a `.env.local` in the project root:

```bash
NEXT_PUBLIC_API_URL=https://your-api.example.com/api
```

Required endpoints (relative to `NEXT_PUBLIC_API_URL`):

- POST `/login`
- POST `/register`
- CRUD `/products` (requires `Authorization: Bearer <token>`)

### Run

```bash
npm run dev
# or: pnpm dev | yarn dev | bun dev
```

Open http://localhost:3000

### Build & Start

```bash
npm run build
npm run start
```

### Lint

```bash
npm run lint
```

## Scripts

- `dev`: start dev server
- `build`: production build
- `start`: start production server
- `lint`: run ESLint

## Project Structure

```
src/
  app/                 # Next.js App Router pages
    page.tsx           # / (home page)
    company/           # /company
    login/             # /login
    register/          # /register
    dashboard/         # /dashboard and nested routes
      inventory/       # /dashboard/inventory (+ create, [id], edit)
  components/          # shared components (layouts, breadcrumbs)
  features/
    auth/              # auth pages and components
    dashboard/         # dashboard layout/components
    inventory/         # inventory UI (tables, forms, sections)
    static/            # static pages (home, company)
  services/            # API calls (auth, product, profile)
  stores/              # Zustand stores (token persistence)
  styles/              # global styles (Tailwind)
```

## Key Modules

- `src/services/auth.ts`: `login`, `register` using `NEXT_PUBLIC_API_URL`
- `src/services/product.ts`: CRUD for `/products` with Bearer token from `useAccountStore`
- `src/stores/useAccountStore.ts`: persists `token` to `localStorage`

## Authentication Flow

1. User registers or logs in → API returns JWT/opaque token
2. Token is saved in Zustand store (persisted to `localStorage`)
3. Requests to product endpoints include `Authorization: Bearer <token>`

## UI/UX

- Tailwind CSS v4 utility classes
- Flowbite components for consistent design
- `nextjs-toploader` for route transition feedback
- React Hot Toast for user notifications
- Lucide React icons for consistent iconography

## Notes

- Ensure the API supports CORS for your dev origin
- Inventory pages assume conventional REST responses (JSON)

## License

Add a license if you plan to open source.
