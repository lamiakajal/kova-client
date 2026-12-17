<div align="center">

# Kova

**A global marketplace for pre-owned goods, with verified sellers and secure payments.**

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Stripe](https://img.shields.io/badge/Stripe-payments-635BFF?logo=stripe&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-8C6239)

[Server repository](https://github.com/lamiakajal/kova-server) · [Report a bug](https://github.com/lamiakajal/kova-client/issues/new?template=bug_report.yml)

</div>

## Overview

Kova is a restrained, editorial marketplace where people buy and sell pre-owned goods with
confidence. Sellers are verified, listings are moderated, payments are handled securely, and
an AI concierge helps shoppers find the right item. This repository contains the web client;
the API lives in [kova-server](https://github.com/lamiakajal/kova-server).

## Features

- Light and dark themes with a considered, minimal design system
- Role-based experiences for buyers, sellers and administrators
- Advanced listing search with filters, sorting and pagination
- Seller verification and moderated listings
- Secure checkout with Stripe
- Dashboards with analytics and charts for every role
- Reviews, wishlist and in-app notifications
- Kova Concierge, an AI shopping assistant grounded in real listings
- Fully responsive from mobile to large desktop screens

> Features are delivered phase by phase; see the [roadmap](#roadmap) for current status.

## Tech stack

| Area           | Technology                           |
| -------------- | ------------------------------------ |
| Framework      | Next.js (App Router), React          |
| Language       | TypeScript (strict)                  |
| Styling        | Tailwind CSS, shadcn/ui, next-themes |
| Motion         | Motion                               |
| Authentication | Better Auth with the MongoDB adapter |
| Data viz       | Recharts                             |
| Payments       | Stripe Checkout                      |
| Tooling        | ESLint, Prettier, GitHub Actions     |

## Getting started

### Prerequisites

- Node.js 20 or newer
- A running instance of [kova-server](https://github.com/lamiakajal/kova-server)
- A MongoDB Atlas cluster

### Installation

```bash
git clone https://github.com/lamiakajal/kova-client.git
cd kova-client
npm install
cp .env.example .env.local
```

Fill in `.env.local` with your own values, then start the development server:

```bash
npm run dev
```

The app runs on `http://localhost:3000`.

## Environment variables

| Variable                                   | Description                                |
| ------------------------------------------ | ------------------------------------------ |
| `NEXT_PUBLIC_APP_URL`                      | Public URL of this app                     |
| `NEXT_PUBLIC_API_URL`                      | Base URL of the Kova API                   |
| `BETTER_AUTH_SECRET`                       | Secret used to sign sessions (server-side) |
| `BETTER_AUTH_URL`                          | Base URL used by Better Auth               |
| `MONGODB_URI`, `MONGODB_DB_NAME`           | MongoDB connection for the auth adapter    |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Optional Google sign-in                    |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`       | Stripe publishable key                     |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`        | Cloudinary cloud name                      |

Only variables prefixed with `NEXT_PUBLIC_` are exposed to the browser.

To create the first administrator, set `ADMIN_NAME`, `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `.env.local` and run `npm run seed:admin`.

## Scripts

| Script               | Description                            |
| -------------------- | -------------------------------------- |
| `npm run dev`        | Start the development server           |
| `npm run build`      | Create a production build              |
| `npm start`          | Serve the production build             |
| `npm run lint`       | Lint the codebase                      |
| `npm run typecheck`  | Type-check without emitting files      |
| `npm run format`     | Format the codebase with Prettier      |
| `npm run seed:admin` | Create the first administrator account |

## Roadmap

| Phase | Scope                                             | Status      |
| ----- | ------------------------------------------------- | ----------- |
| 0     | Repository, tooling and CI                        | Done        |
| 1     | Design system, theming, navbar, footer and toasts | Done        |
| 2     | Authentication, roles and protected routes        | In progress |
| 3     | Home, browse and listing detail pages             | Planned     |
| 4     | Seller onboarding and listing management          | Planned     |
| 5     | Checkout and Stripe payments                      | Planned     |
| 6     | Buyer, seller and admin dashboards                | Planned     |
| 7     | Reviews, wishlist and notifications               | Planned     |
| 8     | Kova Concierge, polish and responsive audit       | Planned     |
| 9     | Deployment and documentation                      | Planned     |

## Development approach

This project was planned and developed with the assistance of AI tools. Every change is
reviewed, tested and owned by the maintainer, and goes through the same pull request and CI
process as any other contribution.

## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) and the
[Code of Conduct](CODE_OF_CONDUCT.md) first. To report a vulnerability, see
[SECURITY.md](SECURITY.md).

## License

Released under the [MIT License](LICENSE).

## Author

**Lamia Kajal** · [GitHub](https://github.com/lamiakajal) · [lamiakajal@gmail.com](mailto:lamiakajal@gmail.com)
