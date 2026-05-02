"use client";
import { useStore } from "./CartContext";
import { findProduct } from "./catalog";

export default function KidsBanner() {
  const { setQuickView } = useStore();
  const p = findProduct("p8");

  return (
    <section id="kids" className="section container">
      <article className="tile tile-wide">
        <div
          className="tile-img"
          style={{ backgroundImage: "url(/assets/2019_D-Strukt.jpg)" }}
          role="img"
          aria-label="Mini Diesel — Kids"
        />
        <div className="tile-overlay">
          <span className="tile-eyebrow">Mini Diesel</span>
          <span className="tile-title">
            Kids&apos;
            <br />
            New In
          </span>
          <button
            className="tile-cta"
            onClick={() => p && setQuickView(p)}
          >
            Shop Kids
          </button>
        </div>
      </article>
    </section>
  );
}
