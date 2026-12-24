<div align="center">

<img src="docs/media/banner.jpg" alt="Kova: pre-owned, perfectly placed" width="100%" />

# Kova

**Pre-owned, perfectly placed.** A marketplace for pre-owned goods with verified sellers and secure payments.

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Stripe](https://img.shields.io/badge/Stripe-payments-635BFF?logo=stripe&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-C9684B)

[Live site](https://kova-lamiakajal-client.vercel.app) ·
[Server API](https://kova-server-duqn.onrender.com/api/v1/health) ·
[Server repository](https://github.com/lamiakajal/kova-server) ·
[Report a bug](https://github.com/lamiakajal/kova-client/issues/new?template=bug_report.yml)

</div>

## At a glance

| Item              | Details                                                                  |
| ----------------- | ------------------------------------------------------------------------ |
| Project           | **Kova**, a marketplace for pre-owned goods                              |
| Purpose           | Buy and sell second-hand items with verified sellers and secure payments |
| Live site         | https://kova-lamiakajal-client.vercel.app                                |
| Server API        | https://kova-server-duqn.onrender.com/api/v1                             |
| Client repository | https://github.com/lamiakajal/kova-client                                |
| Server repository | https://github.com/lamiakajal/kova-server                                |

> [!NOTE]
> **Cold start on the free tier.** The backend runs on Render's free plan, which sleeps after 15 minutes
> without traffic. The first request can take about 50 to 60 seconds to wake it up. The home page handles this
> for you: it shows loading skeletons, retries on its own and refreshes when the data arrives, so you should not
> see an error. If anything looks empty, wait a moment and refresh.

## Demo accounts

| Role   | Email                   | Password       |
| ------ | ----------------------- | -------------- |
| Admin  | kova-admin@gmail.com    | Kova-admin123  |
| Seller | kova-seller@example.com | Kova-seller123 |
| Buyer  | kova-user@example.com   | Kova-user123   |

### Stripe test card

Payments run in Stripe **test mode**, so no real money moves.

| Field         | Value                                  |
| ------------- | -------------------------------------- |
| Card number   | `4242 4242 4242 4242`                  |
| Expiry        | Any future date, for example `12 / 28` |
| CVC           | `123`                                  |
| Name, country | Any value                              |

## Visual showcase

> [!IMPORTANT]
> **Concept art and the demo animation are AI-generated design mockups.** They show the intended look and feel.
> Figures such as revenue or customer counts in them are illustrative, not real data. The **Live screenshots**
> section holds real captures of the running app.

### Concept art

<p align="center">
  <img src="docs/media/mockups/multi-device.jpg" alt="Concept mockup of Kova on laptop, tablet and phone" width="100%" />
</p>

<table>
  <tr>
    <td width="50%" valign="top"><img src="docs/media/mockups/ai-concierge.jpg" alt="Concept mockup of the Kova Concierge chat on a laptop" width="100%" /><br /><sub><b>Kova Concierge</b>: an AI assistant that recommends real listings</sub></td>
    <td width="50%" valign="top"><img src="docs/media/mockups/admin-dashboard.jpg" alt="Concept mockup of the admin dashboard on a laptop" width="100%" /><br /><sub><b>Admin dashboard</b>: analytics, orders and moderation</sub></td>
  </tr>
</table>

<p align="center">
  <img src="docs/media/mockups/mobile-trio.jpg" alt="Concept mockup of Kova on three phones" width="100%" />
</p>

<p align="center">
  <img src="docs/media/mockups/auth-light-dark.jpg" alt="Concept mockup of the sign-in screen in light and dark mode" width="100%" />
</p>

### Demo animation

<p align="center">
  <img src="docs/media/demo.gif" alt="Animated concept walkthrough of Kova" width="80%" />
</p>

### Live screenshots

<table>
  <tr>
    <td width="50%" valign="top"><img src="docs/media/screenshots/home.png" alt="Home" width="100%" /><br /><sub><b>Home</b>: Arch and bento hero with the All, Modern and Vintage switcher</sub></td>
    <td width="50%" valign="top"><img src="docs/media/screenshots/browse-filters.png" alt="Browse and filters" width="100%" /><br /><sub><b>Browse and filters</b>: Backend search, filters, sort and removable filter chips</sub></td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="docs/media/screenshots/listing-details.png" alt="Listing details" width="100%" /><br /><sub><b>Listing details</b>: Gallery, share, wishlist, seller card and similar listings</sub></td>
    <td width="50%" valign="top"><img src="docs/media/screenshots/seller-profile.png" alt="Public seller profile" width="100%" /><br /><sub><b>Public seller profile</b>: Verified badge, rating, listings and buyer reviews</sub></td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="docs/media/screenshots/concierge-ai.png" alt="Kova Concierge AI" width="100%" /><br /><sub><b>Kova Concierge AI</b>: Gemini with tool calling, grounded in real listings</sub></td>
    <td width="50%" valign="top"><img src="docs/media/screenshots/dashboard-user.png" alt="Buyer dashboard" width="100%" /><br /><sub><b>Buyer dashboard</b>: Orders, spending, wishlist and reviews</sub></td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="docs/media/screenshots/dashboard-seller.png" alt="Seller dashboard" width="100%" /><br /><sub><b>Seller dashboard</b>: Sales, listings and monthly trends</sub></td>
    <td width="50%" valign="top"><img src="docs/media/screenshots/dashboard-admin.png" alt="Admin dashboard" width="100%" /><br /><sub><b>Admin dashboard</b>: Platform analytics, moderation and order filters</sub></td>
  </tr>
</table>

<details>
<summary><b>Full home page, light and dark</b> (click to expand)</summary>

<br />

<table>
  <tr>
    <td width="50%" valign="top"><img src="docs/media/screenshots/full-page-light.webp" alt="Full Kova home page in light mode" width="100%" /><br /><sub><b>Light</b></sub></td>
    <td width="50%" valign="top"><img src="docs/media/screenshots/full-page-dark.webp" alt="Full Kova home page in dark mode" width="100%" /><br /><sub><b>Dark</b></sub></td>
  </tr>
</table>

</details>

> Adding your own captures is covered in [`docs/media/README.md`](docs/media/README.md).

## Highlights

| Metric          | Value                                                             |
| --------------- | ----------------------------------------------------------------- |
| Roles           | 3 (buyer, seller, admin) with route and API level checks          |
| Data model      | 9 MongoDB collections, analytics through aggregation pipelines    |
| Automated tests | 89 on the server, plus type check, lint and format checks in CI   |
| Payments        | Stripe Checkout with signed webhooks and server-side verification |
| Resilience      | Cold-start retries, route skeletons and a waking-up state         |
| Accessibility   | Skip link, keyboard support, reduced motion and AA contrast       |

## Overview

Kova is a restrained, editorial marketplace where people buy and sell pre-owned goods with confidence. Sellers
are verified by an administrator, every listing is moderated before it goes public, payments run through Stripe,
and an AI concierge helps shoppers find the right item. This repository is the web client. The API lives in
[kova-server](https://github.com/lamiakajal/kova-server).

## Key features

**Authentication and roles**

- Better Auth with the MongoDB adapter, plus JWT verification on the API through a JWKS endpoint
- Three roles (Buyer, Seller, Admin) with protected routes and a pending state for new sellers
- Optional Google sign-in, shown only when it is configured

**Marketplace and discovery**

- Backend search, category, price, condition and location filters, sorting and pagination
- Removable filter chips, category pages and featured listings with a "Show more" button
- Editorial home page: arch and stacked bento hero, an All, Modern and Vintage switcher, and a slideshow that
  leads with modern gadgets and alternates with vintage pieces
- Shop by condition and FAQ sections, light and dark themes
- Listing gallery with share and wishlist buttons, similar listings and a **public seller profile** with a
  verified badge, rating, listings and buyer reviews

**Seller flow**

- Seller applications with document upload, admin approval, listing creation and editing
- Signed direct uploads to Cloudinary

**Orders and payments**

- Stripe Checkout, signed webhooks and server-side payment verification
- Order timeline from paid to shipped to delivered, and printable receipts at `/receipt/[id]`

**Reviews and community**

- One review per delivered order, with reviewer names masked publicly
- Wishlist with a **navbar heart and saved count**, in-app notifications and home page testimonials

**Kova Concierge**

- Chat widget powered by Google Gemini with tool calling, grounded in real listings so it never invents items

**Dashboards**

- Buyer, seller and admin dashboards with Recharts analytics
- Admin moderation of sellers and listings, user and category management, transactions and reviews
- **Admin order search and date filters**, seller listings on the user detail page and a contact message inbox

**Polish, resilience and accessibility**

- Themed route loaders and skeletons with a minimum height, so the footer never flashes first
- Centred success dialogs after payment, reviews, contact messages and seller applications
- Cold-start handling for the free-tier API: patient retries, a waking state and auto refresh
- Sitemap, robots rules, social preview image, product structured data, skip link, keyboard support and
  reduced motion support

## Pages

| Area       | Routes                                                                                                         |
| ---------- | -------------------------------------------------------------------------------------------------------------- |
| Public     | `/`, `/listings`, `/listings/[id]`, `/categories`, `/categories/[slug]`, `/sellers/[id]`, `/about`, `/contact` |
| Account    | `/login`, `/register`, `/become-seller`, `/wishlist`, `/checkout/[id]`, `/receipt/[id]`                        |
| Dashboards | `/dashboard/user`, `/dashboard/seller`, `/dashboard/admin` and their sub pages                                 |
| Legal      | `/terms`, `/privacy`                                                                                           |
| Errors     | custom 404 and `/unauthorized`                                                                                 |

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
| Hosting        | Vercel (client, Mumbai), Render (server, Singapore)                                   |

## Architecture

<p align="center">
  <img src="docs/media/architecture.svg" alt="Kova architecture diagram" width="100%" />
</p>

- The client signs people in with Better Auth and issues short-lived JWTs.
- The API verifies each token against the client's JWKS endpoint and enforces role checks on every route.
- Prices are always read from the database on the server, never trusted from the browser.

## Order lifecycle

<p align="center">
  <img src="docs/media/order-flow.svg" alt="Order lifecycle from pending to reviewed" width="100%" />
</p>

## Data model

<p align="center">
  <img src="docs/media/data-model.svg" alt="Kova data model with nine MongoDB collections" width="100%" />
</p>

## Design system

Kova uses a warm **Terracotta and Ivory** identity in light and dark mode, set in Playfair Display for headlines and
Inter for text. Deeper accent shades are used for small text and white-on-colour labels, so contrast stays above
4.5:1 (WCAG AA).

<p align="center">
  <img src="docs/media/palette.svg" alt="Kova colour palette in light and dark mode" width="100%" />
</p>

## Local setup

**Prerequisites:** Node.js 20 or newer, a MongoDB Atlas cluster and a running
[kova-server](https://github.com/lamiakajal/kova-server).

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
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`    | Optional Google sign-in credentials          |
| `NEXT_PUBLIC_GOOGLE_AUTH`                     | Set to `true` to show the Google button      |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`          | Stripe publishable key (test mode)           |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`           | Cloudinary cloud name                        |
| `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Used only by `npm run seed:admin`            |

Only variables that start with `NEXT_PUBLIC_` reach the browser. To create the first admin, set the three `ADMIN_*`
values and run `npm run seed:admin`.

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

## Testing status

- Server: 89 automated tests passing
- Client and server: type check, lint and format checks passing in GitHub Actions on `main`
- Manually verified on the live deployment: registration and login for every role, Cloudinary uploads, seller and
  admin dashboards with analytics, Stripe Checkout with the signed webhook (orders become `Confirmed` and `Paid`),
  and the Kova Concierge returning real listings

## NPM packages

**Client:** `@hookform/resolvers`, `better-auth`, `class-variance-authority`, `clsx`, `lucide-react`, `mongodb`, `motion`, `next`, `next-themes`, `react`, `react-dom`, `react-hook-form`, `recharts`, `sonner`, `tailwind-merge`, `zod`

**Client (development):** `@tailwindcss/turbopack`, `@types/node`, `@types/react`, `@types/react-dom`, `eslint`, `eslint-config-next`, `prettier`, `prettier-plugin-tailwindcss`, `tailwindcss`, `tsx`, `typescript`

**Server:** `cloudinary`, `compression`, `cookie-parser`, `cors`, `dotenv`, `express`, `helmet`, `jose`, `mongodb`, `morgan`, `stripe`, `zod`

**Server (development):** `@eslint/js`, `@types/compression`, `@types/cookie-parser`, `@types/cors`, `@types/express`, `@types/morgan`, `@types/node`, `eslint`, `eslint-config-prettier`, `globals`, `prettier`, `tsx`, `typescript`, `typescript-eslint`

## Development approach

This project was planned and developed with the assistance of AI tools. Every change is reviewed, tested and owned
by the maintainer.

## Contributing and license

Please read [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md). To report a
vulnerability, see [SECURITY.md](SECURITY.md). Released under the [MIT License](LICENSE).

## Author

**Lamia Kajal** · [GitHub](https://github.com/lamiakajal) · [LinkedIn](https://www.linkedin.com/in/lamiakajal) ·
[lamiakajal@gmail.com](mailto:lamiakajal@gmail.com)
