"use client";
import { KeyboardEvent, useState } from "react";
import { useStore } from "./CartContext";
import { PRODUCTS } from "./catalog";

const FEATURED_IDS = ["p1", "p2", "p3", "p4"];

export default function MostWanted() {
  const { cartAdd, wishlistHas, wishlistToggle, setQuickView } = useStore();
  const [chosenSize, setChosenSize] = useState<Record<string, string>>({});
  const [added, setAdded] = useState<Record<string, boolean>>({});

  const products = FEATURED_IDS.map((id) =>
    PRODUCTS.find((p) => p.id === id),
  ).filter((p): p is (typeof PRODUCTS)[number] => !!p);

  const sizeKey = (e: KeyboardEvent, sizes: string[], current: string) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return null;
    e.preventDefault();
    const i = sizes.indexOf(current);
    const dir = e.key === "ArrowRight" ? 1 : -1;
    const next = sizes[(i + dir + sizes.length) % sizes.length];
    return next;
  };

  return (
    <section id="bestsellers" className="section container">
      <span className="section-tab">Most Wanted</span>
      <h2 className="section-title">Bestsellers</h2>
      <p className="section-sub">
        The fits flying off shelves. Limited stock.
      </p>

      <div className="most-wanted-row">
        {products.map((p) => {
          const sz = chosenSize[p.id] ?? p.sizes[0];
          const liked = wishlistHas(p.id);
          return (
            <article className="product-card" key={p.id}>
              <div
                className="pc-img"
                style={{ backgroundImage: `url(${p.image})` }}
                role="img"
                aria-label={p.name}
              >
                <button
                  className={`heart ${liked ? "on" : ""}`}
                  onClick={() => wishlistToggle(p.id)}
                  aria-label={
                    liked ? "Remove from wishlist" : "Add to wishlist"
                  }
                  aria-pressed={liked}
                >
                  {liked ? "♥" : "♡"}
                </button>
                <button
                  className="pc-quick"
                  onClick={() => setQuickView(p)}
                  aria-label={`Quick view ${p.name}`}
                >
                  Quick View
                </button>
              </div>
              <div className="pc-body">
                <button
                  className="pc-name pc-link"
                  onClick={() => setQuickView(p)}
                >
                  {p.name}
                </button>
                <div className="pc-meta">{p.meta}</div>
                <div className="pc-price-row">
                  <span className="pc-price">AED {p.price}</span>
                  {p.old && <span className="pc-old">AED {p.old}</span>}
                </div>
                <div
                  className="pc-sizes"
                  role="radiogroup"
                  aria-label={`Select size for ${p.name}`}
                >
                  {p.sizes.map((s) => (
                    <button
                      key={s}
                      type="button"
                      role="radio"
                      aria-checked={sz === s}
                      className={`pc-size ${sz === s ? "on" : ""}`}
                      onClick={() =>
                        setChosenSize((cs) => ({ ...cs, [p.id]: s }))
                      }
                      onKeyDown={(e) => {
                        const next = sizeKey(e, p.sizes, sz);
                        if (next)
                          setChosenSize((cs) => ({ ...cs, [p.id]: next }));
                      }}
                      tabIndex={sz === s ? 0 : -1}
                    >
                      {s}
                    </button>
                  ))}
                </div>
                <button
                  className={`pc-add ${added[p.id] ? "added" : ""}`}
                  onClick={() => {
                    cartAdd({
                      id: p.id,
                      name: p.name,
                      price: p.price,
                      size: sz,
                      image: p.image,
                    });
                    setAdded((a) => ({ ...a, [p.id]: true }));
                    setTimeout(
                      () => setAdded((a) => ({ ...a, [p.id]: false })),
                      1400,
                    );
                  }}
                >
                  {added[p.id] ? "Added ✓" : "Add to Bag"}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
