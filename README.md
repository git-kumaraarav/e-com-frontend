# E-commerce Storefront

A customer-facing online store built with Next.js, React, and TypeScript. The
application brings product discovery, customer accounts, and checkout together
in a responsive storefront backed by the project's commerce API.

## Website features

### Discover products

- Browse featured items, newly launched products, and product collections from
  the home and collection pages.
- Search the catalog by keyword, with paginated results.
- Open product details, view product imagery and descriptions, choose an
  available size variant, and see the price for the selected size.
- Explore related variants and promotional content, including Instagram
  embeds. Customers can also contact the team about custom orders.

### Customer account

- Register, verify an email address, and sign in with email and password.
- Use Google sign-in when the optional Google credentials are configured.
- Manage account details and saved shipping addresses.
- View the wishlist and order history, including order items, totals, payment
  status, and shipping details.

### Cart and checkout

- Add selected product variants to the cart, update quantities, and remove
  items. Cart and wishlist actions are available to signed-in customers.
- Save multiple shipping addresses, choose one during checkout, or add a new
  address without leaving the checkout flow.
- Review order items and totals, then place an order and pay through Razorpay.
- Review the resulting order and payment status, retry an eligible pending
  payment, and open the order details.

### Responsive interface

- Browse and manage the storefront on desktop and mobile layouts.
- See loading, empty, and error states across catalog, account, and checkout
  flows.
- Navigate cursor-paginated product and order listings.

## Technology

- Next.js App Router with React and TypeScript.
- Tailwind CSS for styling and reusable UI components.
- NextAuth for customer sessions and authentication.
- A separate backend API for catalog, customer, cart, and order data.
- Razorpay for checkout payments.

## Getting started

### Prerequisites

- Node.js and npm.
- The commerce backend running and reachable from the frontend.

### Install and configure

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a local environment file from the example:

   ```bash
   cp .env.example .env
   ```

3. Configure `.env`:

   - Set `BACKEND_ROOT_URL` to the backend base URL. If it is unset, the
     application uses `NEXT_PUBLIC_API_URL`.
   - Set `NEXTAUTH_URL` to the URL where this frontend is running, and provide
     a unique `NEXTAUTH_SECRET`. For local development, the example uses
     `http://localhost:3000`. Generate a secret with
     `openssl rand -base64 32`.
   - Set `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` to enable Google sign-in.
   - Set `NEXT_PUBLIC_RAZORPAY_KEY_ID` for Razorpay checkout.

   Keep secrets in `.env`; do not commit them.

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000).

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run build` | Create a production build and check the application. |
| `npm run start` | Serve the production build. |
| `npm run lint` | Run ESLint. |
| `npm run sync:api` | Regenerate `openapi.json` from the sibling `../back` backend and update `types/api.d.ts`. |

`npm run sync:api` requires the backend repository at `../back` with its Python
virtual environment at `../back/.venv`.

## Project structure

- `app/` — App Router pages, layouts, and the NextAuth API route.
- `components/` — Feature components grouped by domain, including account,
  authentication, cart, home, order, and product.
- `components/actions/` — Server actions for authenticated customer
  operations.
- `components/utils/` — Shared server-side utilities for backend requests.
- `lib/api/` — Domain-specific backend API clients.
- `lib/` — Shared application state and data helpers.
- `types/` — Application and generated API types.

## Backend integration

Backend requests are routed through the shared API utilities and use the
configured backend URL. Authenticated requests use the current NextAuth session
to attach the backend access token. API schemas are generated from the backend's
OpenAPI document; update them with `npm run sync:api` rather than editing
`types/api.d.ts` by hand.
