# Warda Al Ard Trading LLC — Food Storage & Warehousing

Multi-page corporate website for **Warda Al Ard Trading LLC**, built with React, TypeScript, Vite, Tailwind CSS v4, React Router, and Lucide Icons.

## Pages
- `/` — Home
- `/about` — About Us
- `/storage-solutions` — Storage Solutions (dry storage vs. temperature-controlled enquiries)
- `/facilities` — Facilities (illustrative gallery & warehousing approach)
- `/quality-standards` — Quality & Storage Standards
- `/contact` — Contact Us (validated enquiry form with backend-ready endpoint or WhatsApp/Email handoff)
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
This repository is pre-configured for Netlify via [`netlify.toml`](./netlify.toml) and [`public/_redirects`](./public/_redirects):
- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Node version:** `22`
- **SPA routing:** Automatic fallback to `/index.html` (`200`)

## Before Publishing
Update placeholder company details in `src/config/site.ts`:
- `whatsappNumber`, `phoneDisplay`, `email`, and `officeAddress`
- `domain` (also update `public/sitemap.xml` and `public/robots.txt`)
- `googleMapsEmbedUrl`
- `formEndpoint` (optional server/Formspree/API endpoint for direct enquiry submissions)
- `socialLinks`
