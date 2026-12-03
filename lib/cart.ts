"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

// Each AURELITH stone is one of a kind, so the cart is a set of slugs (quantity is always 1).
interface CartState {
  slugs: string[];
  open: boolean;
  add: (slug: string) => void;
  remove: (slug: string) => void;
  clear: () => void;
  setOpen: (open: boolean) => void;
}

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      slugs: [],
      open: false,
      add: (slug) => set((s) => ({ slugs: s.slugs.includes(slug) ? s.slugs : [...s.slugs, slug], open: true })),
      remove: (slug) => set((s) => ({ slugs: s.slugs.filter((x) => x !== slug) })),
      clear: () => set({ slugs: [] }),
      setOpen: (open) => set({ open }),
    }),
    { name: "aurelith-cart", partialize: (s) => ({ slugs: s.slugs }) },
  ),
);
