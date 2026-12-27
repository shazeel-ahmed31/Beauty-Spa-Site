# Glow Spa — Where Beauty Meets Serenity

Premium single-page website for **Glow Spa**, a (demo) luxury beauty & wellness spa in Florida.
Built with React + TypeScript + Vite + Tailwind CSS + Framer Motion + Lucide.

## Run locally

```bash
pnpm install
pnpm dev:static   # static frontend on http://localhost:3000
```

Production build:

```bash
pnpm run build:static   # outputs dist/public
npm run build           # full build (frontend + server bundle)
```

## Deploy to Vercel

1. Push this folder to GitHub.
2. In Vercel, Import Project and select the repo.
3. Framework preset: Vite. Build command: `npm run build:static`. Output directory: `dist/public`.
4. Deploy. No environment variables required for the demo site.

## What's inside

- `client/public/logo.svg` + `favicon.svg` — reusable Glow Spa lotus logo assets
- `client/src/components/Logo.tsx` — logo component (light/dark)
- `client/src/components/Navbar.tsx` — transparent-to-ivory nav, animated mobile menu
- `client/src/components/Hero.tsx` — full-screen looping spa video with image fallback + parallax
- `client/src/components/Sections.tsx` — About, Services, Experience, Why Choose
- `client/src/components/GalleryPackagesReviews.tsx` — gallery + lightbox, packages, continuously moving testimonial marquee (pause on hover, prev/next controls, reduced-motion support)
- `client/src/components/BookingContactFooter.tsx` — validated appointment-request form (demo, clearly not a confirmed booking), contact/map, footer + newsletter + back-to-top
- `client/src/data.ts` — services, gallery, packages, reviews (edit content here)

## Demo content notes

- Address, phone and email are fictional demo details — replace before launch.
- Testimonials are illustrative fictional client reviews, labelled "Client Review" — not verified reviews.
- Booking form is a frontend demo: validates, shows success feedback, stores request in localStorage, structured for future backend integration.
- Photography: Unsplash. Hero video: Pexels free stock video.
