"use client";
// Shared, allocation-free state read inside the render loop (no React re-renders per frame).
export const scrollState = { progress: 0, velocity: 0 };
export const pointerState = { x: 0, y: 0 }; // normalized -1..1

export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
