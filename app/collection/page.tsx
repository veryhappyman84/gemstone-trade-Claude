import type { Metadata } from "next";
import Link from "next/link";
import { GEMS, formatPrice, type Family } from "@/lib/catalog";
import { GemIllustration } from "@/components/GemIllustration";

export const metadata: Metadata = {
  title: "The Collection",
  description: "Shop one-of-a-kind natural sapphires, emeralds, rubies, spinels, tourmalines and more.",
};

const FILTERS: { key: "all" | Family; label: string }[] = [
  { key: "all", label: "All stones" },
  { key: "precious", label: "Precious" },
  { key: "semi-precious", label: "Semi-precious" },
];

export default async function Collection({ searchParams }: { searchParams: Promise<{ f?: string }> }) {
  const { f } = await searchParams;
  const active = FILTERS.find((x) => x.key === f)?.key ?? "all";
  const gems = active === "all" ? GEMS : GEMS.filter((g) => g.family === active);
  return (
    <div className="page">
      <div className="section-head">
        <p className="eyebrow">The Collection</p>
        <h1 className="display-sm">Twelve stones. No duplicates.</h1>
        <p className="lede">Each listing is a single, physical stone — the one you see is the one you receive.</p>
      </div>
      <nav className="filters" aria-label="Filter stones">
        {FILTERS.map((x) => (
          <Link key={x.key} href={x.key === "all" ? "/collection" : `/collection?f=${x.key}`} className={x.key === active ? "chip is-active" : "chip"} aria-current={x.key === active ? "page" : undefined}>
            {x.label}
          </Link>
        ))}
      </nav>
      <ul className="grid">
        {gems.map((g) => (
          <li key={g.slug}>
            <Link href={`/gem/${g.slug}`} className="card">
              <GemIllustration cut={g.cut} color={g.color} tint={g.tint} title={`${g.species}, ${g.cut} cut`} />
              <div className="card-body">
                <p className="eyebrow">{g.species}</p>
                <h2 className="h3">{g.name}</h2>
                <p className="muted small">{g.carat.toFixed(2)} ct · {g.origin}</p>
                <p className="price">{formatPrice(g.priceCents)}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
