"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mark } from "./Logo";
import { prefersReducedMotion, scrollState } from "@/lib/motion";

const Experience = dynamic(() => import("./three/Experience"), { ssr: false });

function webglAvailable() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export function Journey() {
  const root = useRef<HTMLDivElement>(null);
  const loader = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [gl, setGl] = useState<boolean | null>(null);

  // WebGL capability check — without it the page is still a complete, readable story.
  useEffect(() => setGl(webglAvailable()), []);

  // Scroll → normalized progress through the journey (read by the render loop, no re-renders).
  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      const el = root.current;
      if (!el) return;
      const top = el.offsetTop;
      const span = el.offsetHeight - innerHeight;
      scrollState.progress = Math.min(1, Math.max(0, (scrollY - top) / span));
      scrollState.velocity = scrollY - last;
      last = scrollY;
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);

  // Cinematic loader: the mark draws itself, the wordmark resolves letter by letter, then the curtain lifts.
  useEffect(() => {
    const el = loader.current;
    if (!el) return;
    const reduced = prefersReducedMotion();
    const tl = gsap.timeline();
    if (!reduced) {
      tl.fromTo(el.querySelectorAll("path"), { strokeDasharray: 120, strokeDashoffset: 120 }, { strokeDashoffset: 0, duration: 1.1, stagger: 0.12, ease: "power2.inOut" })
        .fromTo(el.querySelectorAll(".loader-word span"), { opacity: 0, y: 12, filter: "blur(6px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.6, stagger: 0.05, ease: "power3.out" }, "-=0.5");
    }
    return () => {
      tl.kill();
    };
  }, []);

  useEffect(() => {
    const el = loader.current;
    if (!el || gl === null) return;
    if (!ready && gl) {
      const fallback = setTimeout(() => setReady(true), 4000); // never trap the visitor behind the loader
      return () => clearTimeout(fallback);
    }
    const t = gsap.to(el, { autoAlpha: 0, duration: 0.9, delay: prefersReducedMotion() ? 0 : 1.3, ease: "power2.out" });
    return () => {
      t.kill();
    };
  }, [ready, gl]);

  // Copy reveals, tied to scroll position so text and camera arrive together.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".chapter .reveal").forEach((node) => {
        gsap.fromTo(
          node,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: node, start: "top 85%", toggleActions: "play none none reverse" } },
        );
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <>
      <div ref={loader} className="loader" role="status" aria-label="Loading AURELITH">
        <Mark size={64} />
        <p className="loader-word" aria-hidden>
          {"AURELITH".split("").map((c, i) => (
            <span key={i}>{c}</span>
          ))}
        </p>
      </div>

      <div className="stage" aria-hidden>
        {gl ? <Experience onReady={() => setReady(true)} /> : <div className="stage-fallback" />}
      </div>

      <div id="journey" ref={root} className="journey">
        <section className="chapter chapter-hero" aria-labelledby="h-hero">
          <p className="eyebrow reveal">Natural gemstones · United States</p>
          <h1 id="h-hero" className="display reveal">
            Light, <em>unearthed.</em>
          </h1>
          <p className="lede reveal">
            Rare sapphires, emeralds, rubies and spinels — each one of one, each traced from the mine to your hand.
          </p>
          <div className="cta-row reveal">
            <Link href="/collection" className="btn btn-gold">Explore the collection</Link>
            <a href="#earth" className="btn btn-ghost">Begin the descent ↓</a>
          </div>
        </section>

        <section id="earth" className="chapter chapter-left" aria-labelledby="h-earth">
          <p className="eyebrow reveal">I — The Earth</p>
          <h2 id="h-earth" className="reveal">Ninety million years in the dark.</h2>
          <p className="reveal">
            Heat, pressure and patience. A blue sapphire begins as a trace of titanium and iron caught in corundum,
            deep beneath what is now Sri Lanka. We buy rough from small, licensed mining cooperatives and pay above
            market — because the story of a stone starts with the people who find it.
          </p>
        </section>

        <section className="chapter chapter-right" aria-labelledby="h-cut">
          <p className="eyebrow reveal">II — The Cut</p>
          <h2 id="h-cut" className="reveal">Geometry, then light.</h2>
          <p className="reveal">
            A master cutter studies a rough for days before the first facet. Every angle is a decision between weight
            and life. We always choose life: proportions that return light to your eye, not carats to a scale.
          </p>
        </section>

        <section className="chapter chapter-center chapter-tall" aria-labelledby="h-spectrum">
          <p className="eyebrow reveal">III — The Spectrum</p>
          <h2 id="h-spectrum" className="reveal">Every color the Earth keeps.</h2>
          <p className="reveal">Hover a stone to meet it. Click to hold it.</p>
          <Link href="/collection" className="btn btn-ghost reveal">See all twelve stones</Link>
        </section>

        <section id="provenance" className="chapter chapter-left" aria-labelledby="h-prov">
          <p className="eyebrow reveal">IV — Provenance</p>
          <h2 id="h-prov" className="reveal">Proof, not promises.</h2>
          <div className="proof-grid">
            <article className="glass reveal">
              <h3>Origin traced</h3>
              <p>Mine, cutter and every hand in between, recorded for each stone.</p>
            </article>
            <article className="glass reveal">
              <h3>Independent report</h3>
              <p>Every stone over one carat ships with a report from an independent laboratory.</p>
            </article>
            <article className="glass reveal">
              <h3>Treatment disclosed</h3>
              <p>Heated, oiled or untouched — stated plainly on every listing, never in fine print.</p>
            </article>
          </div>
        </section>

        <section id="concierge" className="chapter chapter-center" aria-labelledby="h-vault">
          <p className="eyebrow reveal">V — The Vault</p>
          <h2 id="h-vault" className="display-sm reveal">One stone. Yours alone.</h2>
          <p className="reveal">
            Reserve online, or book a private video viewing with a gemologist who will turn the stone under daylight
            and candlelight for you.
          </p>
          <div className="cta-row reveal">
            <Link href="/collection" className="btn btn-gold">Enter the vault</Link>
            <a href="mailto:concierge@aurelith.example" className="btn btn-ghost">Book a private viewing</a>
          </div>
        </section>
      </div>
    </>
  );
}
