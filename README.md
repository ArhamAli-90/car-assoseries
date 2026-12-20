# RevLine — Precision Automotive Spare Parts & AI Fitment Platform

Modern Next.js 15 + Tailwind CSS v4 + Framer Motion + Lenis storefront built for digitalizing an automotive spare parts business, complete with scroll-driven animations, custom calibration cursor, quick-quote cart, and future-ready AI car parts integration.

## Features

- **Smooth Scroll & Scroll-Driven Animations**: Lenis inertia scrolling paired with Framer Motion `useScroll`/`useTransform` parallax, 3D isometric layer expansion in the manufacturing process section, and scroll progress bar.
- **Custom Context-Aware Cursor**: Desktop precision reticle with dynamic action capsules (`Quick View`, `Add +`, `Read Quote`) and live blueprint coordinate crosshair (`X / Y`) over engineering visuals.
- **Interactive Spare Parts Catalog**: Filter by category (`Engine`, `Brakes`, `Suspension`, `Transmission`), search by SKU / OEM number / vehicle model, switch `USD $` / `PKR ₨`, inspect vehicle compatibility datasheets, and manage quote cart items.
- **Future-Ready AI Car Parts Integration (`/api/ai/part-finder`)**:
  - Works out-of-the-box with a deterministic VIN prefix decoder + vehicle fitment + symptom NLP engine (`src/lib/ai/part-finder.ts`).
  - Architected with `AIProviderAdapter` so you can plug in Vercel AI SDK (`ai` + `@ai-sdk/google` or `@ai-sdk/openai`) for live multimodal photo recognition and chat diagnostics.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Customize Business Details

Edit `src/config/site.ts` to update your business name, WhatsApp number, email, metrics, and copy, and `src/data/parts.ts` to add or update your spare parts inventory.
"# car-assoseries" 
