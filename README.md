# Auto Parts Market

Independent automotive e-commerce demo built as a monorepo. It does not connect to or modify Auto CRM.

## Structure

```text
auto-ecommerce/
  client/   Next.js 15 storefront
  server/   Express + TypeScript REST API
```

## Requirements

- Node.js 20+
- MongoDB 7+ (optional for the demo fallback; required for persistence)

## Setup

```bash
npm install
copy server/.env.example server/.env
copy client/.env.example client/.env.local
```

Before seeding, edit `server/.env`: use the independent `auto_ecommerce_demo` database, generate a strong random `JWT_SECRET`, and set a unique `DEMO_ACCOUNT_PASSWORD` of at least 12 characters. Never commit the environment file.

```bash
npm run seed --workspace server
npm run dev
```

The storefront runs at `http://localhost:3000`; the API runs at `http://localhost:4000`.
If `MONGODB_URI` is not available, the API uses a clearly-labelled in-memory demo catalog so the storefront can still be reviewed locally. Set `MONGODB_URI` for persistent products, carts, users, and orders.

## Environment

`server/.env`:

- `PORT` — API port, default `4000`
- `MONGODB_URI` — separate MongoDB URI for this application
- `JWT_SECRET` — development secret, replace outside local development
- `CLIENT_URL` — frontend origin

`client/.env.local`:

- `NEXT_PUBLIC_API_URL` — API base URL, default `http://localhost:4000/api`

## Useful commands

```bash
npm run dev
npm run build
npm run lint
npm run test --workspace server
```

## Demo accounts

When MongoDB and `DEMO_ACCOUNT_PASSWORD` are configured, the seed script creates or updates:

- Customer: `customer@demo.local`
- Admin: `admin@demo.local`

Both demo accounts use the password supplied through `DEMO_ACCOUNT_PASSWORD` in the ignored `server/.env`. No account password is included in this repository. Running the seed script again resets these demo accounts to the configured password.

The payment step is a demo adapter only. No real payments are processed. Product compatibility, warranties, delivery promises, ratings, and customer reviews are intentionally not invented.

## Future Auto CRM boundary

`server/src/modules/products/productRepository.ts` is the replacement boundary. Today it uses MongoDB when available and seeded demo data otherwise. A future adapter should implement the same repository methods, keep `externalProductId` separate from `_id`, and synchronize product records, availability, and inventory on a separately configured schedule/API contract.
# mauli_car
