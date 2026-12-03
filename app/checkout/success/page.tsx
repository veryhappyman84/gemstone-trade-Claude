"use client";
import Link from "next/link";
import { useEffect } from "react";
import { useCart } from "@/lib/cart";
import { Mark } from "@/components/Logo";

export default function Success() {
  const clear = useCart((s) => s.clear);
  useEffect(() => clear(), [clear]);
  return (
    <div className="page center-page">
      <Mark size={56} />
      <p className="eyebrow">Order received</p>
      <h1 className="display-sm">It is yours now.</h1>
      <p className="lede">
        A gemologist will inspect your stone once more, then it travels to you insured, overnight. You will receive tracking within one business day.
      </p>
      <Link href="/collection" className="btn btn-ghost">Return to the collection</Link>
    </div>
  );
}
