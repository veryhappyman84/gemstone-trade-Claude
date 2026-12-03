"use client";
import { useEffect, useRef } from "react";
import { pointerState, prefersReducedMotion } from "@/lib/motion";

// A thin gold ring that trails the pointer with spring damping and swells over anything clickable.
// Disabled on touch devices and for reduced motion; the native cursor is never hidden.
export function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine || prefersReducedMotion()) return;
    document.documentElement.classList.add("has-cursor");
    let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y, raf = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY;
      pointerState.x = (x / innerWidth) * 2 - 1;
      pointerState.y = -((y / innerHeight) * 2 - 1);
      const t = e.target as HTMLElement | null;
      const hot = !!t?.closest("a,button,[data-cursor]") || document.body.dataset.cursor === "view";
      ring.current?.classList.toggle("is-hot", hot);
    };
    const loop = () => {
      cx += (x - cx) * 0.18; cy += (y - cy) * 0.18;
      if (ring.current) ring.current.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);
  return <div ref={ring} className="cursor" aria-hidden />;
}
