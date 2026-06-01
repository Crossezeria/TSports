# TSports Dubai — Next.js 15 Website

Production-grade multi-page site for TSports (tetsports.com), a billiard & game-room
equipment retailer at Dragon Mart, Dubai.

## Stack
- Next.js 15 (App Router) · React 19 · TypeScript (strict)
- Single CSS design system (`app/globals.css`) — tokens + semantic component classes
- Server components by default; `'use client'` only where interactive
- Server-side API routes for AI features (key never exposed to client)

## Quick start
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build — run this to verify before deploy
npm start
```

## Environment
Copy `.env.example` → `.env.local` and set:
```
ANTHROPIC_API_KEY=sk-ant-...
```
This is used **server-side only** by `/app/api/news` and `/app/api/reviews`.
The site works fully without it (falls back to seed data).

## Project structure
```
app/                       App Router pages & routes
  layout.tsx               Root layout (Nav, Footer, fonts, JSON-LD)
  page.tsx                 Home
  about/ services/ contact/ faq/ blog/ legal/
  shop/                    Shop index
    [category]/            Dynamic category pages (generateStaticParams)
      [slug]/              Dynamic product detail (generateStaticParams + generateMetadata)
  blog/[slug]/             Dynamic articles
  api/news/  api/reviews/  Server-side AI routes
  sitemap.ts robots.ts not-found.tsx
components/
  ui/                      Primitives: Button, Section, SectionHeader, Container, Icon, Reveal
  layout/                  Nav, Footer, WhatsAppFloat
  sections/                Page sections: Hero, TrustBar, CategoryGrid, ProductGrid, ...
  product/                 ProductCard, WorldMap, CountriesModal
lib/
  types.ts                 Shared TypeScript types
  utils.ts seo.ts          Helpers (waLink, formatDate, buildMetadata, ...)
  data/                    Typed content layer — site, categories, products, services, faqs, reviews, articles
```

## Scaling to 100+ products
Add a product object to `lib/data/products.ts`. Routing, listing pages, the product
detail page, sitemap and metadata are all generated from that array automatically —
no new files or hardcoded markup required.

## Deploy (Vercel)
1. Push this folder to a GitHub repo.
2. Import the repo at vercel.com → it auto-detects Next.js.
3. Add `ANTHROPIC_API_KEY` in Project Settings → Environment Variables (optional).
4. Deploy, then point `tetsports.com` DNS to Vercel.
