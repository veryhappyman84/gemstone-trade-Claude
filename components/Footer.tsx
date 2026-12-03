import Link from "next/link";
import { Wordmark } from "./Logo";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <Wordmark />
          <p className="muted small">Light, unearthed. Rare natural gemstones, traced from mine to hand.</p>
        </div>
        <div>
          <p className="eyebrow">Shop</p>
          <Link href="/collection">All stones</Link>
          <Link href="/collection?f=precious">Precious</Link>
          <Link href="/collection?f=semi-precious">Semi-precious</Link>
        </div>
        <div>
          <p className="eyebrow">Care</p>
          <span>Insured U.S. shipping</span>
          <span>30-day returns</span>
          <span>Independent reports</span>
        </div>
      </div>
      <p className="demo-note small">
        Demo storefront. Stones, prices and reports shown are illustrative; checkout runs in Stripe test mode and no
        payment is taken.
      </p>
    </footer>
  );
}
