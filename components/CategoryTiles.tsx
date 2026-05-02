"use client";
import { MouseEvent } from "react";

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function CategoryTiles() {
  const goto = (id: string) => (e: MouseEvent) => {
    e.preventDefault();
    scrollToId(id);
  };

  return (
    <section className="section container">
      <div className="split-tiles">
        <article id="men" className="tile">
          <div
            className="tile-img"
            style={{ backgroundImage: "url(/assets/men_denim.jpg)" }}
            role="img"
            aria-label="Men's New In"
          />
          <div className="tile-overlay">
            <span className="tile-eyebrow">SS26</span>
            <span className="tile-title">
              Men&apos;s
              <br />
              New In
            </span>
            <a
              href="#bestsellers"
              onClick={goto("bestsellers")}
              className="tile-cta"
            >
              Shop Men
            </a>
          </div>
        </article>
        <article id="women" className="tile">
          <div
            className="tile-img"
            style={{ backgroundImage: "url(/assets/women_denim.jpg)" }}
            role="img"
            aria-label="Women's New In"
          />
          <div className="tile-overlay">
            <span className="tile-eyebrow">SS26</span>
            <span className="tile-title">
              Women&apos;s
              <br />
              New In
            </span>
            <a
              href="#bestsellers"
              onClick={goto("bestsellers")}
              className="tile-cta"
            >
              Shop Women
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
