"use client";
import dynamic from "next/dynamic";
import type { Gem } from "@/lib/catalog";
import { GemIllustration } from "@/components/GemIllustration";

const GemViewer = dynamic(() => import("@/components/three/GemViewer"), {
  ssr: false,
  loading: () => <div className="viewer viewer-loading" />,
});

export function ViewerSlot({ gem }: { gem: Gem }) {
  return (
    <div className="product-media">
      <GemViewer gem={gem} />
      <noscript>
        <GemIllustration cut={gem.cut} color={gem.color} tint={gem.tint} title={gem.name} />
      </noscript>
    </div>
  );
}
