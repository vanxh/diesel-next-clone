"use client";
import { useRef } from "react";
import { useStore } from "./CartContext";
import { findProduct } from "./catalog";

const SLIDES: { productId: string; eyebrow: string; copy: string }[] = [
  {
    productId: "p1",
    eyebrow: "Heritage",
    copy: "Loose, classic five-pocket cut. Reissued with raw indigo wash.",
  },
  {
    productId: "p2",
    eyebrow: "Heritage",
    copy: "Wide leg, dropped crotch, mid-rise. Skater-cut energy.",
  },
  {
    productId: "p3",
    eyebrow: "Heritage",
    copy: "Slouchy boyfriend silhouette with vintage indigo treatment.",
  },
  {
    productId: "p6",
    eyebrow: "Heritage",
    copy: "Bootcut with kick flare. Late-60s denim attitude.",
  },
  {
    productId: "p4",
    eyebrow: "New Era",
    copy: "Slim straight, comfort stretch. Modern fit, modern wash.",
  },
];

export default function Carousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { setQuickView } = useStore();

  const scroll = (dir: 1 | -1) => {
    const t = trackRef.current;
    if (!t) return;
    const card = t.querySelector<HTMLDivElement>(".carousel-card");
    const w = card ? card.offsetWidth + 16 : 396;
    t.scrollBy({ left: dir * w, behavior: "smooth" });
  };

  return (
    <section id="denim" className="section container">
      <span className="section-tab">Our Picks</span>
      <h2 className="section-title">Heritage Denim Reissues</h2>
      <p className="section-sub">Five iconic Diesel fits, reborn for SS26.</p>

      <div className="carousel-wrap">
        <div className="carousel-arrows">
          <button onClick={() => scroll(-1)} aria-label="Previous">
            ‹
          </button>
          <button onClick={() => scroll(1)} aria-label="Next">
            ›
          </button>
        </div>
        <div className="carousel-track" ref={trackRef}>
          {SLIDES.map((s) => {
            const p = findProduct(s.productId);
            if (!p) return null;
            return (
              <article className="carousel-card" key={p.id}>
                <button
                  className="card-img-btn"
                  onClick={() => setQuickView(p)}
                  aria-label={`Quick view ${p.name}`}
                >
                  <span
                    className="card-img"
                    style={{ backgroundImage: `url(${p.image})` }}
                    role="img"
                    aria-label={p.name}
                  />
                </button>
                <div className="card-body">
                  <div className="card-eyebrow">{s.eyebrow}</div>
                  <h3 className="card-title">{p.name}</h3>
                  <p className="card-copy">{s.copy}</p>
                  <button className="btn" onClick={() => setQuickView(p)}>
                    Shop Fit
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
