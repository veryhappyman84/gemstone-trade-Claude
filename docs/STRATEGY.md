# AURELITH — Creative & Technical Strategy

**Rare natural gemstones for the U.S. market — an immersive 3D commerce experience**

Version 1.0 · December 2026 · Status: prototype built (see `/app`, `/components`)

---

## Contents

1. [Creative direction & brand strategy](#1-creative-direction--brand-strategy)
2. [The cinematic 3D world](#2-the-cinematic-3d-world)
3. [Scroll storytelling](#3-scroll-storytelling)
4. [AI-accelerated agency process](#4-ai-accelerated-agency-process)
5. [Premium motion & interaction system](#5-premium-motion--interaction-system)
6. [Three.js architecture](#6-threejs-architecture)
7. [Agency-standard audit](#7-agency-standard-audit)
8. [Scaling the digital experience](#8-scaling-the-digital-experience)
9. [Appendix: prototype map, sources](#appendix)

---

## 1. Creative direction & brand strategy

### 1.1 The business problem

Buying a $2,000–$20,000 colored stone online asks a customer to trust a stranger with something they
cannot touch. The U.S. market's leaders win on one of two axes:

| Player | Strength | Weakness we exploit |
|---|---|---|
| **Brilliant Earth** | Ethical-sourcing story, 40+ U.S. showrooms, broad gem range | Gems are a side category to bridal; catalog UX is generic |
| **Blue Nile / James Allen** | Huge inventory, 360° video, price tools | Diamond-first; colored stones feel secondary; treatment disclosure inconsistent across the category |
| **Rare Carat** | Comparison and transparency tooling, strong reviews | A marketplace aggregator — utility, not desire |
| **1stdibs (dealer marketplace)** | Depth of rare, high-end stones | No single curatorial standard; quality varies by seller |
| **GemSelect** | Volume, low price points | Commodity feel; nothing aspirational |
| **Awwwards jewelry sites** (DDNA, Seed Jewelry, Floema, Piaget *Possession*) | Award-level WebGL storytelling | Brand films, not stores — the story stops where the purchase begins |

**The gap:** nobody combines *award-level emotional storytelling* with *radical transparency* in a
store dedicated to colored stones. AURELITH occupies exactly that intersection.

### 1.2 Audience

| Segment | Who | What they need from the site |
|---|---|---|
| **The Considered Romantic** (primary, 28–40) | Buying an alternative engagement stone; researches for weeks | Confidence: origin, treatment, report, returns. Emotion to justify the price |
| **The Collector** (35–65) | Buys untreated, rare-origin stones as objects of value | Specifics: locality, report lab, untreated status, provenance chain |
| **The Designer / Jeweler** (B2B-lite) | Sources loose stones for custom pieces | Fast filtering, accurate dimensions, reliable availability |

Common thread: **they are buying certainty about something beautiful.** Every design decision serves
either the *beauty* (desire) or the *certainty* (trust). Anything that serves neither is cut.

### 1.3 Goals & KPIs (year one)

- Conversion rate ≥ 0.8% on stone detail pages (luxury e-commerce benchmark is ~0.5–1%)
- Average order value ≥ $4,500
- ≥ 35% of visitors who enter the 3D journey reach chapter IV (Provenance)
- Private-viewing bookings: 3% of product-page visitors
- Core Web Vitals in the "good" band on mid-tier mobile

### 1.4 The emotion

> **Reverent wonder.** The quiet feeling of holding something ninety million years old.

Not flashy luxury (logos, gold leaf). It should feel like a dark natural-history museum after hours,
one spotlight, one stone.

### 1.5 Identity

| Element | Decision | Why |
|---|---|---|
| **Name** | AURELITH = *aurum* (gold, light) + *lithos* (stone) | Literally "light-stone"; reads Latin, premium, pronounceable in English |
| **Line** | *Light, unearthed.* | Two ideas in three words: the beauty (light) and the origin story (unearthed) |
| **Mark** | A faceted "A": a stone's crown in profile, with the table as the crossbar | Monogram and gem diagram at once; works at 16 px (`app/icon.svg`) |
| **Palette** | Obsidian `#07060A`, Onyx `#121016`, Bone `#EDE6DA`, Ash `#A39D94`, Aurum `#C9A45C`, Aurum-Hi `#E8C98A` | Near-black lets gem color be the only saturated hue on screen. Gold appears only on actions and accents |
| **Type** | Cormorant Garamond (display), Inter (UI/body) | High-contrast serif = heritage and craft; neutral grotesk = clarity for specs and prices |
| **Voice** | Short, declarative, sensory, factual. "Heated, no residue." Never "stunning!!" | Luxury restraint *and* trust; the copy itself discloses treatments |
| **Imagery** | Procedural 3D stones (no stock photos) | Ownable look; no licensing issues; every stone's material is driven by its real optical data (IOR, dispersion) |

---

## 2. The cinematic 3D world

**Concept: *The Descent*.** A single vertical column of darkness. The visitor falls through the life of a
gemstone, from the rock it formed in to the moment it becomes theirs. One continuous world, never a
slideshow. Each chapter sits 7 world units below the last (`CHAPTER_DEPTH` in
`components/three/Experience.tsx`).

| # | Scene | Environment & architecture | Light | Materials | Atmosphere |
|---|---|---|---|---|---|
| 0 | **Prologue: The Stone** | Void. A single oval sapphire floating | Procedural softbox env + key strip; cool ring light behind | Physical transmission, IOR 1.77, dispersion, DoubleSide internal reflections | Sparse gold dust; deep obsidian |
| I | **The Earth** | 26 dodecahedral host-rock shards orbit a raw hexagonal corundum crystal | Warm point light from above, like a miner's lamp | Rough flat-shaded basalt; semi-frosted crystal (roughness .38) | Background shifts to umber `#0D0907` |
| II | **The Cut** | A gold wireframe facet plan (EdgesGeometry) collapses onto a finished brilliant | Clean studio light | Line material → polished stone | Navy-black `#06070D`, the cutter's bench at night |
| III | **The Spectrum** | Eight stones form a turning constellation | Full studio | Each stone's own color/IOR/dispersion | The most colorful moment: a reward for scrolling |
| IV | **Provenance** | Three gold orbits (torus rings) circle a ruby | Gold emissive rings add warm fill | Brushed metallic gold | Warm black `#0A0806`: certainty, a seal |
| V | **The Vault** | A single stone rises in a cone of light above a gold plinth | Overhead shaft | Additive translucent cone | Stillness, invitation |

**Camera choreography.** A keyframed rig with *dwell*: for the first and last 20% of each scroll segment
the camera holds, and in between it glides (smoothstep). Copy is therefore always read over a still
frame, and motion happens between thoughts. Pointer adds ±0.35 units of parallax. On portrait screens
the camera centers, pulls back ×1.55, and lifts the subject above the bottom-aligned copy.

**Visual hierarchy.** At any moment the frame holds exactly one focal object. The palette guarantees it:
the world is achromatic, and the only saturated pixels are the gem and the gold calls to action.

**Environmental storytelling.** The background color is itself narrative, interpolated per chapter:
violet-black → earth → night-blue → black → warm gold-black. Visitors feel the shift without being
told.

---

## 3. Scroll storytelling

| Chapter | Copy beat | Where the eye goes | Emotion | Interaction |
|---|---|---|---|---|
| Prologue | "Light, unearthed." | Headline left, stone right: classical asymmetry | Curiosity | Stone spins faster with scroll velocity (feels alive) |
| I Earth | "Ninety million years in the dark." | Crystal glows among dark shards | Awe at time and scale | Shards orbit slowly; camera arcs right |
| II Cut | "Geometry, then light." | The wireframe shrinking is the motion; it drags the eye to the center | Admiration for craft | Blueprint→stone transform is tied *directly* to scroll: the visitor "cuts" the stone |
| III Spectrum | "Every color the Earth keeps." | Constellation rotation follows scroll | Delight, desire | **Hover** names a stone (species, carat, origin); **click** opens it. First commerce touch, earned |
| IV Provenance | "Proof, not promises." | Three glass cards over gold orbits | Trust | Cards are real content (SEO + accessibility), not decoration |
| V Vault | "One stone. Yours alone." | Stone in light shaft, two CTAs | Ownership | "Enter the vault" (shop) / "Book a private viewing" (concierge) |
| Post-journey | "Recently unearthed" grid | Conventional product grid | Decision | Fast route for repeat visitors |

**Principles applied**

1. **Emotion before information, information before transaction.** Desire (0–III) → trust (IV) → action (V).
2. **Motion between thoughts, stillness during reading** (camera dwell).
3. **Never trap the user.** "Explore the collection" is in the hero; the header always links to the shop
   and the bag. Anchor links skip chapters.
4. **The story is HTML.** The canvas is `aria-hidden`; every chapter is a semantic `<section>` with a heading,
   so screen readers and crawlers get the full narrative.

---

## 4. AI-accelerated agency process

| Phase | Weeks | Human-led | AI acceleration | Quality gate |
|---|---|---|---|---|
| **1. Discovery** | 1 | Stakeholder interviews, positioning | Competitor sweep, review mining, market-data synthesis | Positioning one-pager signed off |
| **2. Creative direction** | 1–2 | Concept, naming shortlist, moodboards | 50+ name/line variants; rapid style frames (image models); copy drafts in brand voice | CD selects one concept; no AI output ships unedited |
| **3. Identity & UI** | 2 | Logo, type pairing, layout system | Token generation, component variants, accessibility contrast checks | Brand book v1 |
| **4. 3D world** | 2–3 | Art direction, lighting, camera blocking | Procedural geometry and GLSL drafts; shader parameter sweeps; texture generation | Look-dev review on real devices |
| **5. Engineering** | 3–4 | Architecture, state, security, payments | Component scaffolding, tests, refactors, type-safety, docs (prototype built this way) | Code review by a senior engineer |
| **6. Motion polish** | 1–2 | Timing, easing, feel | Easing curve exploration, variant A/B recordings | Motion review at 60 fps on mid-tier phone |
| **7. Optimization & QA** | 1 | Device lab, accessibility audit | Automated Lighthouse/axe runs, visual regression screenshots, bundle analysis | CWV "good"; WCAG 2.2 AA |
| **8. Launch & care** | ongoing | Content, merchandising | Product copy from gemological data, SEO metadata, anomaly alerts | Monthly performance report |

**Where AI changes the economics:** first drafts of anything (copy, code, shaders, variants) drop from
days to minutes, so the senior team spends its time on *selection and taste*: the part clients pay
$30K+ for. **Where it must not lead:** final art direction, brand voice approval, payment and security
code review, gemological claims (every listing fact must come from a real lab report).

---

## 5. Premium motion & interaction system

| Element | Implementation (prototype) | Purpose in the story | Restraint rule |
|---|---|---|---|
| **Cinematic loader** | The mark draws itself (stroke-dash), letters resolve from blur, curtain lifts (`Journey.tsx`) | Sets the ritual tone; hides shader compile | ≤ 2.5 s; hard fallback at 4 s; instant for reduced motion |
| **Custom cursor** | Gold ring, spring-damped (0.18), swells over interactive elements and 3D stones | Says "this world responds to you" | Native cursor never hidden; disabled on touch and reduced motion |
| **Dynamic light** | Procedural Lightformer environment; candlelight/daylight/studio toggle on product page | Lets buyers judge color shift: real utility | Only three moods, no gimmick colors |
| **Particles** | 900 gold-dust points, one draw call, animated in the vertex shader | Depth cue; the "air" of the vault | Off for reduced motion; additive and faint |
| **Glassmorphism** | `.glass`: 18px blur, 1px hairline, inner highlight | Provenance cards, bag, order summary: "trusted layers" | Only on information that floats over 3D |
| **Hover effects** | Cards lift 6 px, facet art rotates 12°, gold glow | Tactility | 0.6 s ease-out-expo; no bounce |
| **Camera motion** | Frame-rate-independent damping `1 - 0.0015^dt` | Weight, like a film dolly | Dwell holds while reading |
| **Physics feel** | Stone spin responds to scroll velocity; constellation eases to target | Life without a physics engine | Clamped (max 2× spin) |
| **Scroll effects** | GSAP ScrollTrigger copy reveals, synced with camera arrival | Text and image arrive together | Reverse on scroll-up; no scroll-jacking |
| **Micro-interactions** | Gold gradient sweep on primary buttons, press scale .98, bag count badge | Feedback | One effect per element |
| **Transitions** | Drawer slides in on an expo curve; scrim fades | Spatial continuity | 0.5–0.7 s |

---

## 6. Three.js architecture

### 6.1 Stack and why

| Choice | Why |
|---|---|
| **Next.js 15 (App Router)** | Static generation for every stone page (SEO, speed), server route for Stripe, first-class on Vercel |
| **React Three Fiber 9 + drei 10** | Declarative scene graph in React; shares state with UI; drei gives Environment, Lightformer, Html, OrbitControls, PerformanceMonitor |
| **three r187** | Native `MeshPhysicalMaterial.dispersion`, transmission, iridescence |
| **GSAP 3 + ScrollTrigger** | Industry-standard timelines; the loader and copy reveals |
| **Zustand** | Tiny cart store with `localStorage` persistence |
| **Stripe Checkout** | PCI scope stays with Stripe; Apple Pay / Google Pay out of the box |

### 6.2 Scene management

- **One canvas for the whole home journey** (`Experience.tsx`), fixed behind the HTML. Chapters are
  groups at fixed depths; three's frustum culling skips off-screen chapters automatically.
- **Render-loop state lives outside React** (`lib/motion.ts`): scroll progress, velocity and pointer
  are plain mutable objects read in `useFrame`, so scrolling triggers zero React re-renders.
- **Events through overlays:** `eventSource=#journey` + `eventPrefix="client"` let 3D stones receive
  hover/click although HTML sits on top.
- **Product page:** a separate lightweight canvas, lazily imported (`next/dynamic`, `ssr:false`).
- **Grids use SVG facet illustrations** (`GemIllustration.tsx`), not twelve WebGL contexts.

### 6.3 Models

All stones are **procedural** (`lib/gemGeometry.ts`): a gemological lathe profile (culet → pavilion →
girdle → crown → table) revolved with 8–16 segments, then de-indexed so each triangle gets a flat
normal. Five cuts (round, oval, emerald, cushion, pear) from two profiles. Geometry is cached. Zero
model downloads, around 2 KB of code instead of megabytes of glTF.

### 6.4 Lighting & materials

- **Environment from Lightformers** rendered once (`frames={1}`) into a 256 px cube map: studio
  reflections with **no HDR download**.
- **Gem material:** `MeshPhysicalMaterial` with transmission .62, per-species IOR (1.58 beryl → 1.77
  corundum), dispersion from real values, Beer–Lambert attenuation tint, clearcoat, slight iridescence,
  faint emissive so the body color reads on black, `DoubleSide` so back facets reflect inside the stone.
- ACES Filmic tone mapping.

### 6.5 Shaders

Particle system: custom vertex/fragment shader (drift, size attenuation, twinkle) in one draw call.
Roadmap: a custom refraction shader with internal bounce rays (as in drei's `MeshRefractionMaterial`)
for diamonds and white sapphire.

### 6.6 Performance

- `dpr` capped at 1.75; `PerformanceMonitor` drops to 1.15 on decline; `AdaptiveDpr`.
- Home JS: 155 kB first load; three is code-split away from all non-3D pages (~103–112 kB).
- Particles disabled under `prefers-reduced-motion`.
- WebGL capability check; without WebGL a gradient stage keeps the full story readable.

### 6.7 Accessibility

Semantic sections and headings, skip link, visible focus rings, `aria-hidden` canvas, dialog semantics
plus Escape on the bag, `aria-pressed` lighting toggles, reduced-motion path (no camera inertia, no
particles, instant loader, CSS transitions near zero). Contrast: Bone on Obsidian about 16:1, Ash on
Obsidian about 7.4:1.

### 6.8 Commerce & security

- Server re-reads every price from the catalog; the client only sends slugs.
- Input validation (array of ≤ 20 strings, known slugs).
- **Demo mode** with no Stripe key; **live keys are refused** in this build (`sk_live_` guard).
- Security headers (`nosniff`, referrer policy, permissions policy); `/api` and `/checkout` disallowed
  in `robots.txt`.

---

## 7. Agency-standard audit

Self-audit of the prototype, ranked by **impact ÷ effort**.

| # | Area | Finding | Impact | Effort | Priority |
|---|---|---|---|---|---|
| 1 | Conversion | Add Stripe webhook → mark stone sold / remove from catalog (one-of-one inventory) | High | M | **P0 before live** |
| 2 | Trust | Real lab report PDFs and verification links per stone | High | M | **P0 before live** |
| 3 | Content | Real photography/video alongside 3D (3D sells emotion; photos prove reality) | High | M | **P0 before live** |
| 4 | Legal | Terms, returns, privacy (CCPA), FTC Jewelry Guides treatment-disclosure review | High | S | **P0 before live** |
| 5 | Performance | Pre-compile shaders during loader (`gl.compile`) to remove first-scroll hitch | Med | S | P1 |
| 6 | 3D quality | Internal-bounce refraction shader for brilliance; bloom on specular highlights | Med | M | P1 |
| 7 | UX | Filters by color, price, carat, origin, treatment; compare up to 3 stones | High | M | P1 |
| 8 | SEO | Per-stone OG images rendered from the 3D model; education hub (gem guides) | Med | M | P1 |
| 9 | Accessibility | Keyboard path into the Spectrum constellation (currently mouse/touch only; the same links exist in HTML) | Med | S | P1 |
| 10 | Mobile | Lower particle count and segment detail on low-end GPUs | Med | S | P2 |
| 11 | Analytics | Chapter-reach events, viewer-interaction events, funnel | High | S | P1 |
| 12 | Polish | Sound design (optional, off by default): soft resonance on chapter arrival | Low | S | P3 |

**Scores (prototype, out of 10):** Branding 8 · Storytelling 8 · Visual hierarchy 8 · Animation 7 ·
Interaction 7 · Responsiveness 7 · Accessibility 7 · Performance 7 · SEO 7 · UX 7 · Conversion 5
(demo inventory; see P0s).

---

## 8. Scaling the digital experience

### Roadmap

| Phase | Timeline | Deliverables | KPIs |
|---|---|---|---|
| **0. Prototype** ✅ | Done | Journey, collection, 3D viewer, bag, Stripe test checkout, strategy | Builds clean; full flow works |
| **1. Launch-ready** | Months 1–2 | P0 audit items, real inventory (CMS: Sanity/Shopify Hydrogen headless), webhooks, email (Resend), analytics (GA4 + PostHog), legal | Live payments; CWV good |
| **2. Trust & content** | Months 3–4 | Gem education hub, origin stories with mine/cutter profiles, reviews, video viewings via calendar booking | Organic traffic +40%; 3% booking rate |
| **3. Personalization** | Months 5–7 | "Stone finder" quiz → personalized constellation; saved stones; price-drop and new-arrival alerts; AR try-on (WebXR / Quick Look) | Returning-visitor conversion +25% |
| **4. Seasonal worlds** | Ongoing, quarterly | Birthstone month chapters; holiday "Winter Vault" lighting; limited "Origin drops" (e.g., a Montepuez ruby parcel) | Campaign revenue share ≥ 30% |
| **5. Flagship product** | Months 8–12 | Custom setting configurator (stone + metal + setting in 3D); concierge chat assisted by AI, verified by gemologists; i18n (Canada, UK, UAE) with currency and duties | AOV +35%; international ≥ 15% of revenue |

### A/B testing program

1. Journey-first vs. collection-first hero for returning visitors
2. "Reserve this stone" vs. "Add to bag" CTA wording
3. Default lighting mood on product page (studio vs. daylight)
4. Price display: with vs. without "complimentary insured shipping" beside the price

### Future technology to watch

WebGPU renderer (three's `WebGPURenderer`, faster transmission and true ray-marched refraction),
Gaussian-splat captures of real stones, Apple Vision Pro / WebXR showrooms, C2PA-signed media for
provenance, on-chain or signed digital certificates paired with lab reports.

---

## Appendix

### A. Prototype map

| Path | What |
|---|---|
| `app/page.tsx` + `components/Journey.tsx` | Home: loader, 3D journey, chapters, featured grid |
| `components/three/Experience.tsx` | The Descent world, camera rig, six chapters |
| `components/three/Gem.tsx` | Physical gem material + procedural studio environment |
| `components/three/GemViewer.tsx` | Product 3D viewer with three lighting moods |
| `components/three/Particles.tsx` | Gold-dust shader |
| `lib/gemGeometry.ts` | Procedural cuts |
| `lib/catalog.ts` | 12 illustrative stones (demo data) |
| `app/collection`, `app/gem/[slug]` | Shop and product pages (SSG, JSON-LD) |
| `app/checkout`, `app/api/checkout` | Bag review, Stripe Checkout (test) / demo mode |

### B. Sources consulted

- Brilliant Earth, *Best place to buy gemstones*: https://www.brilliantearth.com/gemstones/buying-guide/best-place-to-buy-gemstones
- Rare Carat, *Best places to buy gemstones online*: https://rarecarat.com/blog/diamond-ring-tips/best-places-to-buy-gemstones-online
- LearningJewelry, *Top 5 best places to buy gemstones online (2026)*: https://learningjewelry.com/?p=27181
- 1stdibs, U.S. loose gemstones listings: https://www.1stdibs.com/locations/continental-us/jewelry/loose-gemstones/
- GemSelect: https://www.gemselect.com
- Grand View Research, *U.S. sapphire jewelry market*: https://www.grandviewresearch.com/industry-analysis/us-sapphire-jewelry-market-report
- Rapaport, *A sparkling outlook for the 2025 gem market*: https://rapaport.com/magazine-article/a-sparkling-outlook-for-the-2025-gem-market/
- Next MSC, *Colored gemstones market 2026–2035*: https://www.nextmsc.com/report/colored-gemstones-market-rc6150
- Awwwards: DDNA https://www.awwwards.com/sites/ddna · Seed Jewelry https://www.awwwards.com/sites/seed-jewelry · Piaget Possession https://www.awwwards.com/sites/piaget-possession · Floating 3D Gemstones https://www.awwwards.com/inspiration/floating-3d-gemstones

> Note: retailer-published "best places" guides are marketing-influenced, and market-size estimates vary
> widely between firms. Treat the figures as directional and verify them before using them in investor
> materials.
