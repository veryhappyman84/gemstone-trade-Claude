import Link from "next/link";
import { Journey } from "@/components/Journey";
import { GEMS, formatPrice } from "@/lib/catalog";
import { GemIllustration } from "@/components/GemIllustration";

export default function Home() {
  const featured = GEMS.slice(0, 4);
  return (
    <>
      <Journey />
      <section className="featured" aria-labelledby="h-featured">
        <div className="section-head">
          <p className="eyebrow">This season</p>
          <h2 id="h-featured">Recently unearthed</h2>
        </div>
        <ul className="grid">
          {featured.map((g) => (
            <li key={g.slug}>
              <Link href={`/gem/${g.slug}`} className="card">
                <GemIllustration cut={g.cut} color={g.color} tint={g.tint} />
                <div className="card-body">
                  <p className="eyebrow">{g.species}</p>
                  <h3>{g.name}</h3>
                  <p className="muted small">{g.carat.toFixed(2)} ct · {g.origin}</p>
                  <p className="price">{formatPrice(g.priceCents)}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
