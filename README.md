<div align="center">

# Kova

**Pre-owned, perfectly placed. A marketplace for pre-owned goods with verified sellers and secure payments.**

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Stripe](https://img.shields.io/badge/Stripe-payments-635BFF?logo=stripe&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-8C6239)

[Live site](https://kova-lamiakajal-client.vercel.app) · [Server repository](https://github.com/lamiakajal/kova-server) · [Report a bug](https://github.com/lamiakajal/kova-client/issues/new?template=bug_report.yml)

</div>

## Overview

Kova is a restrained, editorial marketplace where people buy and sell pre-owned goods with confidence.
Sellers are verified by an admin, every listing is moderated before it goes public, payments run through
Stripe, and an AI concierge helps shoppers find the right item. This repository is the web client; the
API lives in [kova-server](https://github.com/lamiakajal/kova-server).

## Live demo

| Service           | URL                                          |
| ----------------- | -------------------------------------------- |
| Website (Vercel)  | https://kova-lamiakajal-client.vercel.app    |
| API (Render)      | https://kova-server-duqn.onrender.com/api/v1 |
| Client repository | https://github.com/lamiakajal/kova-client    |
| Server repository | https://github.com/lamiakajal/kova-server    |

> **Render free tier:** the API sleeps after about 15 minutes without traffic and can take
> around a minute to wake up. If the first request is slow, wait a moment and refresh.

## Demo accounts

Use these to explore every role on the live site.

| Role   | Email                   | Password       |
| ------ | ----------------------- | -------------- |
| Admin  | kova-admin@gmail.com    | Kova-admin123  |
| Seller | kova-seller@example.com | Kova-seller123 |
| User   | kova-user@example.com   | Kova-user123   |

## Test payment (Stripe test mode)

Payments run in Stripe **test mode**, so no real money is charged. At checkout, use:

| Field         | Value                                   |
| ------------- | --------------------------------------- |
| Card number   | `4242 4242 4242 4242`                   |
| Expiry        | Any future date, for example `12 / 28`  |
| CVC           | `123`                                   |
| Name on card  | Any name, for example `Kova Demo Buyer` |
| Country / ZIP | Any value                               |

## Key features

**Authentication and roles**

- Better Auth with the MongoDB adapter, plus JWT verification on the API through a JWKS endpoint
- Three roles (User, Seller, Admin) with protected routes, and a pending state for new sellers

**Marketplace and search**

- Browse listings with search, category, price, condition and location filters, sorting and pagination
- Editorial home page with an arch and stacked bento hero, an All / Modern / Vintage switcher and an animated brand emblem
- Category pages, featured listings, light and dark themes

**Seller flow**

- Seller applications with document upload, admin approval, listing creation and editing
- Signed direct uploads to Cloudinary

**Orders and payments**

- Stripe Checkout, signed webhooks and server-side payment verification
- Order timeline from paid to shipped to delivered, and printable receipts at `/receipt/[id]`

**Reviews and community**

- One review per delivered order, with reviewer names masked publicly
- Wishlist, in-app notifications and home page testimonials

**Kova Concierge**

- Chat widget powered by Google Gemini with tool calling, grounded in real listings so it never invents items

**Dashboards**

- Buyer, seller and admin dashboards with Recharts analytics
- Admin moderation of sellers and listings, user and category management, transactions, reviews and a contact message inbox

**Marketing, SEO and accessibility**

- About, Contact, Terms, Privacy and Become a Seller pages
- Sitemap, robots rules, social preview image and product structured data
- Skip link, keyboard support and reduced motion support

## Tech stack

| Area           | Technology                                                                            |
| -------------- | ------------------------------------------------------------------------------------- |
| Framework      | Next.js (App Router), React                                                           |
| Language       | TypeScript (strict)                                                                   |
| Styling        | Tailwind CSS, shadcn/ui, next-themes                                                  |
| Motion         | Motion                                                                                |
| Authentication | Better Auth with the MongoDB adapter                                                  |
| Data viz       | Recharts                                                                              |
| Backend        | Express API ([kova-server](https://github.com/lamiakajal/kova-server)), MongoDB Atlas |
| Payments       | Stripe Checkout                                                                       |
| Media          | Cloudinary                                                                            |
| AI             | Google Gemini                                                                         |
| Hosting        | Vercel (client), Render (server)                                                      |

## Screenshots

| Home (light)             | Home (dark)              |
| ------------------------ | ------------------------ |
| _Screenshot coming soon_ | _Screenshot coming soon_ |

| Listing details          | Checkout and receipt     |
| ------------------------ | ------------------------ |
| _Screenshot coming soon_ | _Screenshot coming soon_ |

| Seller dashboard         | Admin dashboard          |
| ------------------------ | ------------------------ |
| _Screenshot coming soon_ | _Screenshot coming soon_ |

<!-- Replace each placeholder with: ![Alt text](docs/screenshots/file-name.png) -->

## Architecture

```
Browser ──> Next.js client (Vercel)
              ├── Better Auth: sessions, issues JWTs, serves /api/auth/jwks
              └── Express API (Render) ──> MongoDB Atlas
                    ├── verifies JWTs against the client's JWKS
                    ├── Stripe (checkout and webhooks)
                    ├── Cloudinary (signed uploads)
                    └── Gemini (concierge)
```

## Local setup

**Prerequisites:** Node.js 20 or newer, a MongoDB Atlas cluster and a running [kova-server](https://github.com/lamiakajal/kova-server).

```bash
git clone https://github.com/lamiakajal/kova-client.git
cd kova-client
npm install
cp .env.example .env.local
npm run dev
```

The app runs on `http://localhost:3000`.

### Environment variables

Fill `.env.local` with your own values. Never commit real secrets.

| Variable                                      | Description                                  |
| --------------------------------------------- | -------------------------------------------- |
| `NEXT_PUBLIC_APP_URL`                         | Public URL of this app                       |
| `NEXT_PUBLIC_API_URL`                         | Base URL of the Kova API (ends in `/api/v1`) |
| `BETTER_AUTH_SECRET`                          | Long random secret (server-side only)        |
| `BETTER_AUTH_URL`                             | Base URL used by Better Auth                 |
| `MONGODB_URI`, `MONGODB_DB_NAME`              | MongoDB connection for the auth adapter      |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`    | Optional Google sign-in                      |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`          | Stripe publishable key (test mode)           |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`           | Cloudinary cloud name                        |
| `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Used only by `npm run seed:admin`            |

Only variables that start with `NEXT_PUBLIC_` are exposed to the browser. To create the first admin, set the three
`ADMIN_*` values and run `npm run seed:admin`.

### Scripts

| Script               | Description                            |
| -------------------- | -------------------------------------- |
| `npm run dev`        | Start the development server           |
| `npm run build`      | Create a production build              |
| `npm start`          | Serve the production build             |
| `npm run lint`       | Lint the codebase                      |
| `npm run typecheck`  | Type-check without emitting files      |
| `npm run format`     | Format the codebase with Prettier      |
| `npm run seed:admin` | Create the first administrator account |

## NPM packages

**Client:** `@hookform/resolvers`, `better-auth`, `class-variance-authority`, `clsx`, `lucide-react`, `mongodb`, `motion`, `next`, `next-themes`, `react`, `react-dom`, `react-hook-form`, `recharts`, `sonner`, `tailwind-merge`, `zod`

**Client (development):** `@tailwindcss/turbopack`, `@types/node`, `@types/react`, `@types/react-dom`, `eslint`, `eslint-config-next`, `prettier`, `prettier-plugin-tailwindcss`, `tailwindcss`, `tsx`, `typescript`

**Server:** `cloudinary`, `compression`, `cookie-parser`, `cors`, `dotenv`, `express`, `helmet`, `jose`, `mongodb`, `morgan`, `stripe`, `zod`

**Server (development):** `@eslint/js`, `@types/compression`, `@types/cookie-parser`, `@types/cors`, `@types/express`, `@types/morgan`, `@types/node`, `eslint`, `eslint-config-prettier`, `globals`, `prettier`, `tsx`, `typescript`, `typescript-eslint`

## Testing status

- Server: automated test suite (85 tests) passing
- Client and server: type check, lint and format checks passing in GitHub Actions on `main`
- Manually verified on the live production deployment: registration and login for all roles, Cloudinary photo uploads, seller and admin dashboards with Recharts analytics, Stripe Checkout with the signed webhook (orders become `Confirmed` and `Paid`), and the Kova Concierge AI returning real listings

## Development approach

This project was planned and developed with the assistance of AI tools. Every change is reviewed, tested and owned by
the maintainer.

## Contributing and license

Please read [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md). To report a vulnerability,
see [SECURITY.md](SECURITY.md). Released under the [MIT License](LICENSE).

## Author

**Lamia Kajal** · [GitHub](https://github.com/lamiakajal) · [LinkedIn](https://www.linkedin.com/in/lamiakajal) · [lamiakajal@gmail.com](mailto:lamiakajal@gmail.com)
