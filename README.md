# Nest Craft Solutions — Starter Company Website

This is a starter React (Vite) project with TailwindCSS and Framer Motion.
It is preconfigured as a single-page company website (Home, Services, About, Contact).

## Quick start

1. Extract the zip.
2. From the project folder run:
   ```bash
   npm install
   npm run dev
   ```
3. Open http://localhost:5173

## What is included
- Vite + React
- TailwindCSS config (postcss)
- Framer Motion usage in components
- Simple components: Navbar, Hero, Services, About, Contact, Footer

Customize the content inside `src/` (company name, tagline, services, etc.)

## Meta Pixel

Set `VITE_META_PIXEL_ID` to the Meta Pixel ID `1565767948696815` in the Vercel
Production environment (and locally in an untracked `.env.local` file when
needed). Rebuild and redeploy after changing the variable. The Pixel is disabled
when the variable is missing or is not numeric. The browser only receives the
Pixel ID; do not put access tokens or other secrets in `VITE_*` variables.

The Pixel reports PageView on initial load and client-side route changes,
Contact for telephone or WhatsApp link clicks, and Lead after the enquiry API
confirms storage acceptance. Email/WhatsApp draft preparation is not reported as
a Lead. The current site has no consent banner or consent preference mechanism.
