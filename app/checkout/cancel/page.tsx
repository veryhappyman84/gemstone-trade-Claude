import Link from "next/link";

export default function Cancel() {
  return (
    <div className="page center-page">
      <p className="eyebrow">Payment not completed</p>
      <h1 className="display-sm">Your stones are still waiting.</h1>
      <p className="lede">Nothing was charged. Your bag is saved on this device.</p>
      <Link href="/checkout" className="btn btn-gold">Return to checkout</Link>
    </div>
  );
}
