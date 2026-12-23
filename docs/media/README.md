# Media guide

Everything the main README shows lives in this folder. The SVG files are finished artwork. The PNG and GIF
files are **neutral placeholders with the final filenames**, so the README layout is correct today. Replace
each one with a real capture, keeping the same name, and nothing else needs to change.

## What is already here

| File                  | What it is                                   |
| --------------------- | -------------------------------------------- |
| `banner.svg`          | Top banner (1600 x 480)                      |
| `architecture.svg`    | System diagram (1200 x 520)                  |
| `mockup-devices.html` | Template that frames two captures as mockup  |
| `mockup-devices.png`  | Placeholder, replace with the rendered HTML  |
| `demo.gif`            | Placeholder, replace with a screen recording |
| `screenshots/*.png`   | Placeholders, replace with real captures     |

## Files to capture

Capture at a browser window of **1600 x 1000** (Chrome DevTools, Device toolbar, "Responsive"), with the
Terracotta light theme, using the demo accounts from the main README.

| File                               | Size (px)   | Ratio  | What to show                                          |
| ---------------------------------- | ----------- | ------ | ----------------------------------------------------- |
| `screenshots/home.png`             | 1600 x 1000 | 16:10  | Home page hero with the All, Modern, Vintage switcher |
| `screenshots/browse-filters.png`   | 1600 x 1000 | 16:10  | Browse page with a few filters and filter chips on    |
| `screenshots/listing-details.png`  | 1600 x 1000 | 16:10  | One listing with gallery, price, Share and seller     |
| `screenshots/seller-profile.png`   | 1600 x 1000 | 16:10  | Public seller profile with rating and listings        |
| `screenshots/concierge-ai.png`     | 1600 x 1000 | 16:10  | Kova Concierge open with a real product card answer   |
| `screenshots/dashboard-user.png`   | 1600 x 1000 | 16:10  | Buyer dashboard overview                              |
| `screenshots/dashboard-seller.png` | 1600 x 1000 | 16:10  | Seller dashboard with charts                          |
| `screenshots/dashboard-admin.png`  | 1600 x 1000 | 16:10  | Admin dashboard with charts and stats                 |
| `screenshots/mobile-home.png`      | 780 x 1688  | 9:19.5 | Home page at 390 x 844, captured at 2x                |
| `mockup-devices.png`               | 1600 x 1000 | 16:10  | Rendered from `mockup-devices.html` (steps below)     |
| `demo.gif`                         | 1280 x 720  | 16:9   | 20 to 40 second walkthrough, under 10 MB              |

Keep each PNG under about 400 KB (export as PNG, then run it through a tool such as Squoosh).

## Make the device mockup

1. Add `screenshots/home.png` and `screenshots/mobile-home.png`.
2. Open `mockup-devices.html` in Chrome.
3. Open DevTools, press `Ctrl+Shift+P`, run **Capture node screenshot** with the `main.stage` element selected.
4. Save the result as `mockup-devices.png` (it will be 1600 x 1000).

## Record the demo

Record the live site with a free tool such as ScreenToGif or ShareX at 1280 x 720, 12 to 15 frames per second.
A good route: home hero, a search with filters, a listing, add to wishlist, checkout with the Stripe test card,
the receipt, then the admin dashboard. For a longer walkthrough, upload a video to YouTube and link it in the
main README instead.
