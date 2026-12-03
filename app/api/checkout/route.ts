import { NextResponse } from "next/server";
import Stripe from "stripe";
import { getGem } from "@/lib/catalog";

// Creates a Stripe Checkout Session from slugs only. Prices are always re-read from the server catalog,
// so a tampered client can never change what is charged.
// Without STRIPE_SECRET_KEY the route runs in demo mode and skips Stripe entirely.
export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const raw = (body as { slugs?: unknown })?.slugs;
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > 20 || !raw.every((s) => typeof s === "string")) {
    return NextResponse.json({ error: "Expected a non-empty list of stones" }, { status: 400 });
  }
  const gems = [...new Set(raw as string[])].map(getGem);
  if (gems.some((g) => !g)) return NextResponse.json({ error: "Unknown stone" }, { status: 400 });

  const origin = process.env.NEXT_PUBLIC_SITE_URL || new URL(req.url).origin;
  const key = process.env.STRIPE_SECRET_KEY;

  if (!key) {
    return NextResponse.json({ url: `${origin}/checkout/success?demo=1`, demo: true });
  }
  if (key.startsWith("sk_live_")) {
    // Guard rail for the demo phase: refuse live keys until real inventory and policies are in place.
    return NextResponse.json({ error: "Live Stripe keys are disabled in this build" }, { status: 503 });
  }

  const stripe = new Stripe(key);
  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: gems.map((g) => ({
        quantity: 1,
        price_data: {
          currency: "usd",
          unit_amount: g!.priceCents,
          product_data: {
            name: `${g!.name} — ${g!.carat.toFixed(2)} ct ${g!.species}`,
            description: `${g!.origin} · ${g!.treatment}`,
            metadata: { slug: g!.slug },
          },
        },
      })),
      shipping_address_collection: { allowed_countries: ["US"] },
      success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/checkout/cancel`,
      metadata: { slugs: gems.map((g) => g!.slug).join(",") },
    });
    return NextResponse.json({ url: session.url });
  } catch (e) {
    console.error("stripe checkout error", e);
    return NextResponse.json({ error: "Checkout is unavailable right now" }, { status: 502 });
  }
}
