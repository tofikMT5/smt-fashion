# SMT Fashion Project Memory

## Tech Stack & Architecture
- **Frontend/Backend:** Next.js 14+ (App Router), React, Tailwind CSS
- **Database:** PostgreSQL hosted on Neon Database (neon.tech)
- **ORM:** Drizzle ORM (`drizzle-kit push` for migrations, `drizzle-kit studio` for viewing)
- **Hosting:** Vercel (Auto-deploy connected to `main` branch of GitHub repository)
- **Admin Setup:** Admin login is `owner@smtfashion.com` / `SMT@Fashion2026`

## Key Implementation Details
- The database is live and connected via `DATABASE_URL` in `.env`.
- Mock orders and customers have been wiped using `scripts/reset-orders.ts` to prepare for real customers.
- The `src/db/seed.ts` script successfully updated all product images to valid Unsplash URLs, fixing broken image issues. 
- Features like "Out of Stock" prevent adding items to cart on both the product page and quick-add overlays.

## Rules for Future Work
- Do not reset the database randomly as it is now holding live production data.
- Always use `drizzle-kit push` when changing `schema.ts`.
- Push to GitHub `main` branch to trigger live Vercel deployments.
