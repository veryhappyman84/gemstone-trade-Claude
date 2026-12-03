import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { GEMS, SITE_URL, formatPrice, getGem } from "@/lib/catalog";
import { AddToBag } from "@/components/AddToBag";
import { ViewerSlot } from "./ViewerSlot";

export function generateStaticParams() {
  return GEMS.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const g = getGem((await params).slug);
  if (!g) return {};
  return {
    title: `${g.name} — ${g.carat.toFixed(2)} ct ${g.species}`,
    description: `${g.story} ${g.carat.toFixed(2)} ct ${g.species} from ${g.origin}. ${g.treatment}.`,
    alternates: { canonical: `/gem/${g.slug}` },
  };
}

export default async function GemPage({ params }: { params: Promise<{ slug: string }> }) {
  const g = getGem((await params).slug);
  if (!g) notFound();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${g.name} — ${g.species}`,
    description: g.story,
    category: "Loose gemstone",
    url: `${SITE_URL}/gem/${g.slug}`,
    offers: { "@type": "Offer", price: (g.priceCents / 100).toFixed(2), priceCurrency: "USD", availability: "https://schema.org/InStock" },
    additionalProperty: [
      { "@type": "PropertyValue", name: "Carat weight", value: g.carat },
      { "@type": "PropertyValue", name: "Origin", value: g.origin },
      { "@type": "PropertyValue", name: "Treatment", value: g.treatment },
    ],
  };
  const specs: [string, string][] = [
    ["Species", g.species],
    ["Weight", `${g.carat.toFixed(2)} ct`],
    ["Cut", `${g.cut[0].toUpperCase()}${g.cut.slice(1)}`],
    ["Dimensions", `${g.dimensionsMm} mm`],
    ["Origin", g.origin],
    ["Treatment", g.treatment],
    ["Documentation", g.report],
  ];
  return (
    <div className="page product">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ViewerSlot gem={g} />
      <div className="product-info">
        <Link href="/collection" className="link small">← The collection</Link>
        <p className="eyebrow">{g.species}</p>
        <h1 className="display-sm">{g.name}</h1>
        <p className="lede">{g.story}</p>
        <p className="price price-lg">{formatPrice(g.priceCents)}</p>
        <AddToBag slug={g.slug} />
        <dl className="specs">
          {specs.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
        <p className="muted small">Insured overnight shipping across the U.S. · 30-day returns · Private video viewing on request</p>
      </div>
    </div>
  );
}
