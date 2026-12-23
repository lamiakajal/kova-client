# Media guide

Everything the main README shows lives in this folder. The SVG files are finished artwork, and the JPG files and the demo GIF are AI-generated concept art, which the
README labels as such. The PNG screenshots are **neutral placeholders with the final filenames**, so the README layout is correct today. Replace
each one with a real capture, keeping the same name, and nothing else needs to change.

## What is already here

| File                                                                  | What it is                                                  |
| --------------------------------------------------------------------- | ----------------------------------------------------------- |
| `banner.jpg`                                                          | Top banner (concept art)                                    |
| `banner.svg`                                                          | Alternative vector banner, used by the server README        |
| `mockups/*.jpg`                                                       | Concept art: multi-device, Concierge, admin, mobile, auth   |
| `demo.gif`                                                            | Concept animation. Replace with a real recording when ready |
| `architecture.svg`, `order-flow.svg`, `data-model.svg`, `palette.svg` | Diagrams                                                    |
| `screenshots/*.png`                                                   | Placeholders, replace with real captures                    |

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
| `demo.gif`                         | 1280 x 720  | 16:9   | 20 to 40 second walkthrough, under 10 MB              |

Keep each PNG under about 400 KB (export as PNG, then run it through a tool such as Squoosh).

## Record a real demo

The current `demo.gif` is concept art. Replace it with a recording of the live site.

**Set up**

1. Use Chrome in a fresh window sized **1280 x 720** (DevTools, Device toolbar, "Responsive", 1280 x 720), light theme.
2. Wake the API first by opening the site once, so the recording starts fast.
3. Sign in with the demo accounts from the main README. Use the Stripe test card for payment.
4. Record with ScreenToGif or ShareX at 12 to 15 frames per second, no audio.

**Shot list (about 40 seconds)**

| Time     | What to do                                                                        |
| -------- | --------------------------------------------------------------------------------- |
| 0 to 5   | Home page: let the hero slideshow change, switch the All, Modern and Vintage tabs |
| 5 to 12  | Browse: search, apply two filters, show the filter chips, remove one              |
| 12 to 18 | Open a listing: gallery, Share, wishlist heart, then the seller profile           |
| 18 to 24 | Ask Kova Concierge for an item and show the product card it returns               |
| 24 to 32 | Checkout with the Stripe test card, then the success dialog and the receipt       |
| 32 to 40 | Sign in as admin: dashboard charts, then Orders with a search and date filter     |

**Export**

Keep the file under 10 MB, since GitHub renders larger GIFs slowly. If you recorded a video, convert it with
ffmpeg:

```bash
ffmpeg -i demo.mp4 -vf "fps=12,scale=1280:-1:flags=lanczos,split[s0][s1];[s0]palettegen[p];[s1][p]paletteuse" demo.gif
```

For a longer walkthrough, upload a video to YouTube and add its link under the demo section of the main README.
