"use client";
import { MouseEvent } from "react";
import Header from "./Header";

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Hero() {
  const goto = (id: string) => (e: MouseEvent) => {
    e.preventDefault();
    scrollToId(id);
  };

  return (
    <section className="hero" id="top" aria-label="Diesel SS26">
      <Header />
      <div className="sale-cta" role="region" aria-label="Sale">
        <div className="sale-cta-headline">
          SALE - UP TO 40% OFF ON SELECTED STYLES
        </div>
        <div className="sale-cta-buttons">
          <a href="#men" onClick={goto("men")} className="sale-cta-btn">
            Shop Man
          </a>
          <a href="#women" onClick={goto("women")} className="sale-cta-btn">
            Shop Woman
          </a>
          <a href="#kids" onClick={goto("kids")} className="sale-cta-btn">
            Shop Kids
          </a>
        </div>
      </div>
    </section>
  );
}
