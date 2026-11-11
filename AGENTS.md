<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Project Guidelines

## Architecture

- Use the Next.js App Router under `app/`; keep route-specific pages, layouts, and server actions close to their route.
- Organize reusable components under `components/` by domain (`auth`, `cart`, `home`, `layout`, `product`, `shared`, `carousel`).
- Keep presentation in each domain's `ui/` directory and client-side hooks/stateful behavior in its `logic/` directory. Keep reusable visual primitives in `components/ui/`.
- Keep backend calls and server actions in `components/actions/`, shared server-only request handling in `components/utils/`, and application data helpers in `lib/`.

## Authentication

- Use NextAuth for credentials and Google sign-in; do not call backend authentication endpoints directly from client components.
- Use `getServerSession(authOptions)` for server-side session checks and `getSession()`/`signIn()`/`signOut()` from `next-auth/react` in client components.
- Route backend requests through `components/utils/apiFetch.ts` so the current session access token and unauthorized handling remain consistent.
- Protect authenticated routes through `proxy.ts` and keep callback URLs restricted to same-origin paths.

## Code Style

- Use TypeScript and the `@/*` path alias for workspace imports.
- Follow existing Tailwind utility-class and component patterns; reuse components from `components/ui/` before adding new primitives.
- Preserve explicit error handling and user-facing error states. Log unexpected failures with useful context.

## Build and Test

- Run `npm run lint` for lint validation.
- Run `npm run build` for type-checking and production-build validation.
- Use `npm run dev` for local development.

## Next.js Changes

- Before changing Next.js behavior or conventions, read the relevant guide in `node_modules/next/dist/docs/`.
- Do not remove or edit the generated `nextjs-agent-rules` block above; Next.js may regenerate it.

## Backend Response Format 
### With Pagination

`{
    "status": true,
    "status_code": 200,
    "timestamp": null,
    "data": {
        "next": "http://127.0.0.1:8000/api/products/?cursor=cD0yMDI2LTEwLTIzKzA4JTNBNTclM0EzOC4zNTk3MjklMkIwMCUzQTAw",
        "previous": null,
        "results": [
        {
            "id": 7,
            "name": "Example Product",
            "slug": "example-product-1793693654",
            "description": "A product description",
            "image": null,
            "attributes": {
            "color": "blue",
            "size": "80x60x30",
            "fit": "fit"
            },
            "is_active": true,
            "created_at": "2026-11-03T08:14:14.948922Z",
            "updated_at": "2026-11-03T11:31:43.137504Z",
            "size_variants": [
                {
                "size": "28", 
                "stock": "20"
                "price": "300"
                }, 
                ...

            ]
        }
        ...
        ]
    }
}`
### Without Pagination

`
{
    "status": true,
    "status_code": 200,
    "timestamp": null,
    "data": {
        "id": 9,
        "name": "Example Product",
        "slug": "example-product-1794284532",
        "description": "A product description",
        "image": null,
        "attributes": {
            "color": "blue"
        },
        "is_active": true,
        "created_at": "2026-11-10T04:22:12.776674Z",
        "updated_at": "2026-11-10T04:22:12.776696Z",
        "size_variants": [
            {
                "size": 28, 
                "stock": 20,
                "price": 300,
            }, 
            {
                "size": 30, 
                "stock": 20,
                "price": 500,
            }
            ...
        ]
    }
}
`

## API

Pagination is implemented with `CursorPaginationExt`:

- Page size: **10**
- Pagination style: **cursor-based**
- Typical response fields: `next`, `previous`, `results`

### Products

Defined in `ProductViewSet`.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products/` | List products |
| POST | `/api/products/` | Create product |
| GET | `/api/products/{slug}/` | Retrieve product |
| PUT | `/api/products/{slug}/` | Update product |
| PATCH | `/api/products/{slug}/` | Partially update product |
| DELETE | `/api/products/{slug}/` | Delete product |

### Orders

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/orders/` | List orders |
| POST | `/api/orders/` | Create order |
| GET | `/api/orders/{id}/` | Retrieve order |
| PUT | `/api/orders/{id}/` | Update order |
| PATCH | `/api/orders/{id}/` | Partially update order |
| DELETE | `/api/orders/{id}/` | Delete order |

### Cart items

Defined in `CartViewSet`.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/u/cart-items/` | List current user’s cart |
| POST | `/api/u/cart-items/` | Add cart item |
| GET | `/api/u/cart-items/{id}/` | Retrieve cart item |
| PUT | `/api/u/cart-items/{id}/` | Update cart item |
| PATCH | `/api/u/cart-items/{id}/` | Partially update cart item |
| DELETE | `/api/u/cart-items/{id}/` | Delete cart item |

### Wishlist

Defined in `WishListViewset`.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/u/wish-list/` | List current user’s wishlist |
| POST | `/api/u/wish-list/` | Add wishlist item |
| GET | `/api/u/wish-list/{id}/` | Retrieve wishlist item |
| PUT | `/api/u/wish-list/{id}/` | Update wishlist item |
| PATCH | `/api/u/wish-list/{id}/` | Partially update wishlist item |
| DELETE | `/api/u/wish-list/{id}/` | Delete wishlist item |

### Instagram feed

Defined in `InstagramFeedViewSet`.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/instagram-feed/` | List Instagram posts |
| GET | `/api/instagram-feed/{id}/` | Retrieve Instagram post |


### Search

Defined in `SearchViewSet`.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/search/?q=<term>` | Search active products |

### Carousel banners

Defined in `CarouselBannerViewSet`.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/banners/` | List banners |
| POST | `/api/banners/` | Create banner |
| GET | `/api/banners/{id}/` | Retrieve banner |
| PUT | `/api/banners/{id}/` | Update banner |
| PATCH | `/api/banners/{id}/` | Partially update banner |
| DELETE | `/api/banners/{id}/` | Delete banner |

### Event sale banners

Defined in `EventSaleBannerViewSet`.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/event-banners/` | List event banners |
| POST | `/api/event-banners/` | Create event banner |
| GET | `/api/event-banners/{id}/` | Retrieve event banner |
| PUT | `/api/event-banners/{id}/` | Update event banner |
| PATCH | `/api/event-banners/{id}/` | Partially update event banner |
| DELETE | `/api/event-banners/{id}/` | Delete event banner |

### Newly launched products

Defined in `NewlyLaunched`.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/newly-launched/` | List active products ordered by creation date |

## Authentication and profile APIs

Defined in `users/views.py`.

These are all non-paginated single-action endpoints:

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register/` | Register a user |
| POST | `/api/auth/login/` | Login and receive JWT tokens |
| POST | `/api/auth/token/` | Obtain JWT token pair |
| POST | `/api/auth/token/refresh/` | Refresh JWT tokens |
| GET | `/api/auth/me/` | Retrieve current user profile |
| PUT | `/api/auth/me/` | Update current user profile |
| PATCH | `/api/auth/me/` | Partially update current user profile |
| POST | `/api/auth/oauth/` | Google OAuth login |

## Other routes

| Method | Endpoint | Description |
|---|---|---|
| Any | `/admin/` | Django admin |
| Any | `/media/<path>` | Development media serving when `DEBUG=True` |

### Summary

| Category | Endpoints |
|---|---|
| Actually paginated | Products, orders, cart items, wishlist, Instagram feed |
| Pagination configured but ineffective | Search, newly launched |
| No pagination configured | Banners, event banners, authentication, user profile, OAuth |