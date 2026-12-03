import type { MetadataRoute } from "next";
import { GEMS, SITE_URL } from "@/lib/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/collection`, changeFrequency: "daily", priority: 0.9 },
    ...GEMS.map((g) => ({ url: `${SITE_URL}/gem/${g.slug}`, changeFrequency: "weekly" as const, priority: 0.8 })),
  ];
}
