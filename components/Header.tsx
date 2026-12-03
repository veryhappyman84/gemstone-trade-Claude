"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Wordmark } from "./Logo";
import { useCart } from "@/lib/cart";

export function Header() {
  const count = useCart((s) => s.slugs.length);
  const setOpen = useCart((s) => s.setOpen);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return (
    <header className="site-header">
      <Link href="/" aria-label="AURELITH home" className="brand">
        <Wordmark />
      </Link>
      <nav aria-label="Primary">
        <Link href="/collection">Collection</Link>
        <Link href="/#provenance">Provenance</Link>
        <Link href="/#concierge">Concierge</Link>
        <button className="cart-button" onClick={() => setOpen(true)} aria-label={`Open bag, ${mounted ? count : 0} items`}>
          Bag <span className="cart-count">{mounted ? count : 0}</span>
        </button>
      </nav>
    </header>
  );
}
