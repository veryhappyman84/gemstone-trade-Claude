# AURELITH — Light, unearthed.

Immersive 3D storefront for rare natural gemstones (U.S. market). Next.js 15 · React Three Fiber · GSAP · Stripe Checkout.

> **Demo build.** The 12 stones, prices and reports are illustrative. Checkout runs in Stripe **test mode**
> (or a no-Stripe demo mode); live keys are refused by the API route.

- Strategy and creative direction: [`docs/STRATEGY.md`](docs/STRATEGY.md)

## Run locally

```bash
npm install
cp .env.example .env.local   # optional: add a Stripe TEST secret key
npm run dev                  # http://localhost:3000
```

Without `STRIPE_SECRET_KEY`, "Pay securely" skips Stripe and goes straight to the success page (demo mode).

## Deploy to Vercel

1. Sign in at <https://vercel.com> with GitHub and click **Add New → Project**.
2. Import `veryhappyman84/gemstone-trade-claude` (choose the branch to deploy). Framework preset is detected as **Next.js**; keep the defaults.
3. Under **Environment Variables** add:
   - `NEXT_PUBLIC_SITE_URL`: your production URL, e.g. `https://aurelith.vercel.app`
   - `STRIPE_SECRET_KEY`: a **test** key `sk_test_…` from <https://dashboard.stripe.com/test/apikeys> (optional)
4. Click **Deploy**. Every later push to that branch redeploys automatically.

Test payment card: `4242 4242 4242 4242`, any future date, any CVC, any ZIP.

## Structure

| Path | Purpose |
|---|---|
| `components/three/Experience.tsx` | Home 3D journey "The Descent" (6 chapters, scroll-driven camera) |
| `components/three/Gem.tsx` | Physical gem material + procedural studio lighting |
| `components/three/GemViewer.tsx` | Product-page 3D viewer with lighting moods |
| `lib/gemGeometry.ts` | Procedural gem cuts (round, oval, emerald, cushion, pear) |
| `lib/catalog.ts` | Demo catalog (server source of truth for prices) |
| `app/api/checkout/route.ts` | Stripe Checkout Session / demo mode |

## Screenshots

| Prologue | Spectrum |
|---|---|
| ![Prologue](docs/screenshots/01-prologue.png) | ![Spectrum](docs/screenshots/02-spectrum.png) |
| **Provenance** | **Product viewer** |
| ![Provenance](docs/screenshots/03-provenance.png) | ![Product](docs/screenshots/04-product.png) |
