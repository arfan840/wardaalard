# Warda Al Ard Trading LLC — Foodstuff Trading & Wholesale Distribution

Multi-page corporate website for **Warda Al Ard Trading LLC**, built with React, TypeScript, Vite, Tailwind CSS v4, React Router, and Lucide Icons.

## Pages
- `/` — Home (Featured wholesale lines, real packing & canning videos, broader commodity range)
- `/about` — About Us
- `/products` — Wholesale Product Catalog (Bulk Dates, Tomato Paste, Pasta & Spaghetti, Meat, plus staple commodities; `/storage-solutions` redirects here)
- `/distribution` — Distribution & Operations (real packing videos & product gallery; `/facilities` redirects here)
- `/quality-standards` — Quality & Standards
- `/contact` — Wholesale RFQ Form (validated enquiry form with backend-ready endpoint or WhatsApp/Email handoff)
- `*` — Custom 404 Page

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```

## Deploying to Netlify
Pre-configured via [`netlify.toml`](./netlify.toml) and [`public/_redirects`](./public/_redirects):
- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Node version:** `22`
- **SPA routing:** Automatic fallback to `/index.html` (`200`)

## Before Publishing
Update placeholder company details in `src/config/site.ts`:
- `whatsappNumber`, `phoneDisplay`, `email`, and `officeAddress`
- `domain` (also update `public/sitemap.xml` and `public/robots.txt`)
- `googleMapsEmbedUrl`
- `formEndpoint` (optional server/Formspree/API endpoint for direct RFQ submissions)
- `socialLinks`
