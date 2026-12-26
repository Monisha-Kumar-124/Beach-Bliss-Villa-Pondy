# Beach Bliss Villas, Pondicherry — Website Concept

A luxury coastal hospitality website concept built for **Beach Bliss Villas | Private & Clean (Whole Place)** in **Kottakuppam, Pondicherry, India**.

**Live Demo:** https://beach-bliss-villas-847005655497.asia-south1.run.app

> **Client Demonstration Notice:** This project uses verified public business details and publicly accessible property photographs documented in [`PROPERTY_RESEARCH.md`](./PROPERTY_RESEARCH.md) and [`IMAGE_SOURCES.md`](./IMAGE_SOURCES.md). Final pricing, house rules, official email/social links, and image usage rights should be confirmed with the property owner before live commercial launch.

---

## Features

- **Editorial Coastal Design:** Warm ivory (`#FAF7F2`), sand (`#F2ECE2`), deep ocean (`#0E2A3A`), and muted sea-green (`#3D6B66`) paired with *Cormorant Garamond* and *Plus Jakarta Sans*.
- **Genuine Property Photography:** 21 visually screened, watermark-free real photographs stored in `public/images/property/` (no AI-generated or generic stock substitutes; old pool photos excluded).
- **Verified Whole-Place 3BHK Accommodations:** Showcases Units **B1**, **B2**, **Beach Bliss 3**, and **Beach House B5** with real capacities, highlights, and direct enquiry pre-fill.
- **Categorized Gallery & Lightbox:** Filter by *Living & Spaces*, *Bedrooms*, *Kitchen & Dining*, or *Bath & Entrance*, with a full-screen keyboard-accessible lightbox (`Esc`, `←`, `→`).
- **Interactive Location Map:** Built with `@vis.gl/react-google-maps` featuring verified pins for Beach Bliss Villas and nearby Pondicherry landmarks, plus direct Google Maps directions links and a graceful fallback alert when unconfigured.
- **Verified Ratings & Honest Reviews Placeholder:** Displays the verified Google `4.8 / 5` (`387 reviews`) score and Airbnb guest-praised themes without fabricating testimonials.
- **WhatsApp Reservation Enquiry Workflow:** Strict date & required-field validation, live night counter, pre-formatted WhatsApp enquiry generator (`wa.me`), copy-to-clipboard button, and clear *enquiry only (not confirmed booking)* messaging.
- **SEO & Accessibility:** Semantic HTML5, Open Graph/Twitter cards, verified `LodgingBusiness` JSON-LD, SVG monogram favicon, `robots.txt`, `sitemap.xml`, keyboard navigation, and `prefers-reduced-motion` support.

---

## Local Setup & Development

### Prerequisites
- Node.js 22+ (with `npm`) or [Bun](https://bun.sh)

### Install Dependencies
```bash
bun install
# or
npm install
```

### Environment Variables
Copy `.env.example` to `.env` and add your values:
```bash
cp .env.example .env
```

| Variable | Required | Description |
| --- | --- | --- |
| `VITE_GOOGLE_MAPS_API_KEY` | Optional | Client-side Google Maps JavaScript API key (restrict by HTTP referrer & Maps JS API). If blank, the Location section renders a clean fallback with a direct Google Maps button. |
| `VITE_GOOGLE_MAPS_MAP_ID` | Optional | Cloud Map ID (defaults to `DEMO_MAP_ID` for `AdvancedMarkerElement`). |
| `VITE_OWNER_WHATSAPP` | Optional | Overrides WhatsApp number for enquiries (country code + digits only, e.g. `918056732468`). |
| `VITE_OWNER_PHONE` | Optional | Overrides displayed phone number (e.g. `+91 80567 32468`). |
| `VITE_OWNER_EMAIL` | Optional | Adds an email contact line to the footer when provided. |

### Run Development Server
```bash
bun run dev
# or
npm run dev
```
Open `http://localhost:5173`.

### Typecheck, Build & Production Preview
```bash
npm run typecheck
npm run build
npm start
```
The production Express server (`server.js`) serves `./dist` on `PORT` (default `8080`), binds `127.0.0.1` locally and `0.0.0.0` on Cloud Run, and provides `/healthz`.

---

## Owner Customization Guide

All business details live in a single typed file:

**[`src/config/propertyConfig.ts`](./src/config/propertyConfig.ts)**

From there, the owner can update:
- Business name, headline, and demonstration notice
- Phone number, WhatsApp number, email, address, and social media links
- Check-in/check-out timings and house rules
- Accommodation descriptions, capacities, and listing links
- Amenities and "Good to Know" stay notices
- Gallery items and captions
- Approved guest testimonials (`ratings.approvedTestimonials`)

---

## Deployment

### Google Cloud Run (Recommended)
**Current Service URL:** https://beach-bliss-villas-847005655497.asia-south1.run.app

1. Build the production bundle (embeds `VITE_*` variables):
   ```bash
   npm run build
   ```
2. Deploy with `gcloud alpha run deploy` (see `cloud-run-deploy` workflow), ensuring `.env*` stays excluded via `.gcloudignore`.
3. Add your deployed domain(s) to the HTTP referrer restrictions on your `VITE_GOOGLE_MAPS_API_KEY`.

### Static Hosting (Netlify / Vercel / Cloudflare Pages)
- **Build command:** `npm run build`
- **Output directory:** `dist`
- Configure `VITE_GOOGLE_MAPS_API_KEY` and any `VITE_OWNER_*` overrides in your hosting provider's environment variables.

---

## Documentation
- [`PROPERTY_RESEARCH.md`](./PROPERTY_RESEARCH.md) — Verified property facts, listing links, discrepancies, and owner checklist.
- [`IMAGE_SOURCES.md`](./IMAGE_SOURCES.md) — Audit table of every photo's original URL, dimensions, source listing, and exclusion notes.
