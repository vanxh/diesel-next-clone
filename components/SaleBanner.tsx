"use client";
import { MouseEvent } from "react";
import { useStore } from "./CartContext";
import { PRODUCTS } from "./catalog";

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function SaleBanner() {
  const { setQuickView } = useStore();
  const goto = (id: string) => (e: MouseEvent) => {
    e.preventDefault();
    scrollToId(id);
  };
  const onSale = PRODUCTS.filter((p) => p.tags.includes("sale")).slice(0, 4);

  return (
    <section id="sale" className="section container">
      <span className="section-tab">Sale</span>
      <h2 className="section-title">Up to 60% Off</h2>
      <p className="section-sub">
        Selected styles, while stocks last. Free returns on all orders.
      </p>

      <div className="sale-grid">
        {onSale.map((p) => (
          <button
            key={p.id}
            className="sale-card"
            onClick={() => setQuickView(p)}
            aria-label={`Quick view ${p.name}`}
          >
            <span
              className="sale-card-img"
              style={{ backgroundImage: `url(${p.image})` }}
            />
            <span className="sale-card-body">
              <span className="sale-card-name">{p.name}</span>
              <span className="sale-card-prices">
                <span className="sale-card-price">AED {p.price}</span>
                {p.old && (
                  <span className="sale-card-old">AED {p.old}</span>
                )}
              </span>
            </span>
          </button>
        ))}
      </div>

      <div className="sale-links">
        <a href="#men" onClick={goto("men")} className="btn">
          Shop Men&apos;s Sale
        </a>
        <a href="#women" onClick={goto("women")} className="btn">
          Shop Women&apos;s Sale
        </a>
        <a href="#kids" onClick={goto("kids")} className="btn">
          Shop Kids&apos; Sale
        </a>
      </div>
    </section>
  );
}
