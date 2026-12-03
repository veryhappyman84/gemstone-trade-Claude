"use client";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart";

export function AddToBag({ slug }: { slug: string }) {
  const { slugs, add, setOpen } = useCart();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const inBag = mounted && slugs.includes(slug);
  return inBag ? (
    <button className="btn btn-ghost" onClick={() => setOpen(true)}>In your bag — view</button>
  ) : (
    <button className="btn btn-gold" onClick={() => add(slug)}>Reserve this stone</button>
  );
}
