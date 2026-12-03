"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart";
import { formatPrice, getGem } from "@/lib/catalog";
import { GemIllustration } from "@/components/GemIllustration";

export default function Checkout() {
  const slugs = useCart((s) => s.slugs);
  const remove = useCart((s) => s.remove);
  const [mounted, setMounted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => setMounted(true), []);

  const items = (mounted ? slugs : []).map(getGem).filter((g): g is NonNullable<typeof g> => Boolean(g));
  const total = items.reduce((s, g) => s + g.priceCents, 0);

  async function pay() {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slugs }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) throw new Error(data.error || "Checkout failed");
      window.location.href = data.url;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Checkout failed");
      setBusy(false);
    }
  }

  return (
    <div className="page checkout">
      <div className="section-head">
        <p className="eyebrow">Checkout</p>
        <h1 className="display-sm">Review your stones</h1>
      </div>
      {mounted && items.length === 0 ? (
        <p className="lede">Your bag is empty. <Link href="/collection" className="link">Browse the collection →</Link></p>
      ) : (
        <div className="checkout-grid">
          <ul className="drawer-list">
            {items.map((g) => (
              <li key={g.slug}>
                <div className="thumb"><GemIllustration cut={g.cut} color={g.color} tint={g.tint} /></div>
                <div>
                  <p className="item-name">{g.name}</p>
                  <p className="muted small">{g.species} · {g.carat.toFixed(2)} ct · {g.treatment}</p>
                </div>
                <div className="item-right">
                  <p>{formatPrice(g.priceCents)}</p>
                  <button className="link small" onClick={() => remove(g.slug)}>Remove</button>
                </div>
              </li>
            ))}
          </ul>
          <aside className="glass summary" aria-label="Order summary">
            <div className="row"><span>Subtotal</span><span>{formatPrice(total)}</span></div>
            <div className="row"><span>Insured shipping</span><span>Complimentary</span></div>
            <div className="row muted small"><span>Sales tax</span><span>Calculated at payment</span></div>
            <div className="row total"><span>Total</span><span>{formatPrice(total)}</span></div>
            <button className="btn btn-gold" onClick={pay} disabled={busy || items.length === 0}>
              {busy ? "Opening secure payment…" : "Pay securely with Stripe"}
            </button>
            {error && <p className="error" role="alert">{error}</p>}
            <p className="muted small">Test mode: no real payment is taken. Use card 4242 4242 4242 4242.</p>
          </aside>
        </div>
      )}
    </div>
  );
}
