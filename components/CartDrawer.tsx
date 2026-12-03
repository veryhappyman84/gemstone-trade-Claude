"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { useCart } from "@/lib/cart";
import { formatPrice, getGem } from "@/lib/catalog";
import { GemIllustration } from "./GemIllustration";

export function CartDrawer() {
  const { slugs, open, setOpen, remove } = useCart();
  const panel = useRef<HTMLDivElement>(null);
  const items = slugs.map(getGem).filter((g): g is NonNullable<typeof g> => Boolean(g));
  const total = items.reduce((s, g) => s + g.priceCents, 0);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    panel.current?.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  return (
    <div className={open ? "drawer is-open" : "drawer"} aria-hidden={!open}>
      <div className="drawer-scrim" onClick={() => setOpen(false)} />
      <div ref={panel} className="drawer-panel glass" role="dialog" aria-modal="true" aria-label="Your bag" tabIndex={-1}>
        <div className="drawer-head">
          <h2>Your bag</h2>
          <button className="link" onClick={() => setOpen(false)} aria-label="Close bag">Close</button>
        </div>
        {items.length === 0 ? (
          <p className="muted">Your bag is empty. Every stone is one of one — when it is gone, it is gone.</p>
        ) : (
          <ul className="drawer-list">
            {items.map((g) => (
              <li key={g.slug}>
                <div className="thumb"><GemIllustration cut={g.cut} color={g.color} tint={g.tint} /></div>
                <div>
                  <p className="item-name">{g.name}</p>
                  <p className="muted small">{g.species} · {g.carat.toFixed(2)} ct</p>
                </div>
                <div className="item-right">
                  <p>{formatPrice(g.priceCents)}</p>
                  <button className="link small" onClick={() => remove(g.slug)}>Remove</button>
                </div>
              </li>
            ))}
          </ul>
        )}
        <div className="drawer-foot">
          <div className="row"><span>Subtotal</span><span>{formatPrice(total)}</span></div>
          <p className="muted small">Insured overnight shipping across the U.S. · 30-day returns</p>
          <Link
            href="/checkout"
            className={items.length ? "btn btn-gold" : "btn btn-gold is-disabled"}
            aria-disabled={!items.length}
            tabIndex={items.length ? 0 : -1}
            onClick={() => setOpen(false)}
          >
            Secure checkout
          </Link>
        </div>
      </div>
    </div>
  );
}
