"use client";
import { MouseEvent, useState } from "react";
import Image from "next/image";
import { useStore } from "./CartContext";

type NavEntry = {
  label: string;
  sectionId: string;
  active?: boolean;
  sale?: boolean;
  cols: { title: string; items: { label: string; sectionId: string }[] }[];
  promo?: { img: string; label: string; sectionId: string };
};

const NAV: NavEntry[] = [
  {
    label: "What's New",
    sectionId: "bestsellers",
    active: true,
    cols: [
      {
        title: "Just In",
        items: [
          { label: "New Arrivals", sectionId: "bestsellers" },
          { label: "Spring Picks", sectionId: "bestsellers" },
          { label: "SS26 Collection", sectionId: "bestsellers" },
          { label: "Editor's Edit", sectionId: "bestsellers" },
        ],
      },
      {
        title: "Capsules",
        items: [
          { label: "Denim Reissues", sectionId: "denim" },
          { label: "Logo Heritage", sectionId: "men" },
          { label: "Workwear", sectionId: "men" },
          { label: "Resort", sectionId: "women" },
        ],
      },
    ],
    promo: {
      img: "/assets/men_denim.jpg",
      label: "SS26 Drop",
      sectionId: "bestsellers",
    },
  },
  {
    label: "Denim",
    sectionId: "denim",
    cols: [
      {
        title: "Fits",
        items: [
          { label: "Skinny", sectionId: "denim" },
          { label: "Slim", sectionId: "denim" },
          { label: "Straight", sectionId: "denim" },
          { label: "Bootcut", sectionId: "denim" },
          { label: "Relaxed", sectionId: "denim" },
          { label: "Carrot", sectionId: "denim" },
        ],
      },
      {
        title: "Heritage",
        items: [
          { label: "1985 Larkee", sectionId: "denim" },
          { label: "1993 D-Vyl", sectionId: "denim" },
          { label: "1996 D-Sire", sectionId: "denim" },
          { label: "2019 D-Strukt", sectionId: "denim" },
        ],
      },
    ],
    promo: {
      img: "/assets/1996_D-Sire.jpg",
      label: "Iconic Fits",
      sectionId: "denim",
    },
  },
  {
    label: "Men",
    sectionId: "men",
    cols: [
      {
        title: "Clothing",
        items: [
          { label: "Tees", sectionId: "men" },
          { label: "Sweatshirts", sectionId: "men" },
          { label: "Jackets", sectionId: "men" },
          { label: "Trousers", sectionId: "men" },
          { label: "Shorts", sectionId: "men" },
        ],
      },
      {
        title: "Accessories",
        items: [
          { label: "Bags", sectionId: "men" },
          { label: "Belts", sectionId: "men" },
          { label: "Caps", sectionId: "men" },
          { label: "Sunglasses", sectionId: "men" },
          { label: "Watches", sectionId: "men" },
        ],
      },
    ],
    promo: {
      img: "/assets/men_denim.jpg",
      label: "Men's SS26",
      sectionId: "men",
    },
  },
  {
    label: "Women",
    sectionId: "women",
    cols: [
      {
        title: "Clothing",
        items: [
          { label: "Tees", sectionId: "women" },
          { label: "Dresses", sectionId: "women" },
          { label: "Outerwear", sectionId: "women" },
          { label: "Skirts", sectionId: "women" },
          { label: "Knitwear", sectionId: "women" },
        ],
      },
      {
        title: "Accessories",
        items: [
          { label: "Bags", sectionId: "women" },
          { label: "Heels", sectionId: "women" },
          { label: "Sneakers", sectionId: "women" },
          { label: "Jewellery", sectionId: "women" },
        ],
      },
    ],
    promo: {
      img: "/assets/women_denim.jpg",
      label: "Women's SS26",
      sectionId: "women",
    },
  },
  {
    label: "Kids",
    sectionId: "kids",
    cols: [
      {
        title: "Boys",
        items: [
          { label: "Tees", sectionId: "kids" },
          { label: "Jeans", sectionId: "kids" },
          { label: "Outerwear", sectionId: "kids" },
        ],
      },
      {
        title: "Girls",
        items: [
          { label: "Tees", sectionId: "kids" },
          { label: "Jeans", sectionId: "kids" },
          { label: "Dresses", sectionId: "kids" },
        ],
      },
      {
        title: "Baby",
        items: [
          { label: "Newborn", sectionId: "kids" },
          { label: "0-24 Months", sectionId: "kids" },
        ],
      },
    ],
    promo: {
      img: "/assets/2019_D-Strukt.jpg",
      label: "Mini Diesel",
      sectionId: "kids",
    },
  },
  {
    label: "Sale",
    sectionId: "sale",
    sale: true,
    cols: [
      {
        title: "Shop By Category",
        items: [
          { label: "Denim", sectionId: "denim" },
          { label: "Tops", sectionId: "sale" },
          { label: "Outerwear", sectionId: "sale" },
          { label: "Shoes", sectionId: "sale" },
          { label: "Bags", sectionId: "sale" },
        ],
      },
      {
        title: "Shop By Gender",
        items: [
          { label: "Men", sectionId: "men" },
          { label: "Women", sectionId: "women" },
          { label: "Kids", sectionId: "kids" },
        ],
      },
    ],
    promo: {
      img: "/assets/1985_Larkee.jpg",
      label: "Up to 60% off",
      sectionId: "sale",
    },
  },
];

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Header() {
  const { cartCount, setDrawer, wishlist } = useStore();
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const goto = (id: string) => (e: MouseEvent) => {
    e.preventDefault();
    setHoverIdx(null);
    scrollToId(id);
  };

  return (
    <>
      <a className="hero-logo" href="#top" onClick={goto("top")} aria-label="Diesel Home">
        <Image
          src="/assets/logo.png"
          alt="Diesel"
          width={360}
          height={198}
          priority
        />
      </a>

      <div className="topbar">
        <nav
          className="main-nav"
          aria-label="primary"
          onMouseLeave={() => setHoverIdx(null)}
        >
          {NAV.map((n, i) => (
            <div
              key={n.label}
              className="nav-item-wrap"
              onMouseEnter={() => setHoverIdx(i)}
              onFocus={() => setHoverIdx(i)}
            >
              <a
                href={`#${n.sectionId}`}
                onClick={goto(n.sectionId)}
                className={`nav-item ${n.active ? "active" : ""} ${n.sale ? "nav-sale" : ""}`}
                aria-haspopup="true"
                aria-expanded={hoverIdx === i}
              >
                {n.label}
              </a>
            </div>
          ))}
          <button
            className="nav-icon"
            aria-label="Search"
            onClick={() => setDrawer("search")}
          >
            ⌕
          </button>
          <button
            className="nav-icon"
            aria-label="Account"
            onClick={() => setDrawer("account")}
          >
            ◯
          </button>
          <button
            className="nav-icon"
            aria-label={`Wishlist (${wishlist.length})`}
            onClick={() => setDrawer("wishlist")}
          >
            {wishlist.length > 0 ? "♥" : "♡"}
          </button>
          <button
            className="cart-trigger"
            aria-label="Cart"
            onClick={() => setDrawer("cart")}
          >
            BAG <span className="badge">{cartCount}</span>
          </button>

          {hoverIdx !== null && (
            <div
              className="mega-menu open"
              onMouseEnter={() => setHoverIdx(hoverIdx)}
              onMouseLeave={() => setHoverIdx(null)}
            >
              <div className="mega-col">
                {NAV[hoverIdx].cols.map((c) => (
                  <div key={c.title} style={{ marginBottom: 18 }}>
                    <h4>{c.title}</h4>
                    <ul>
                      {c.items.map((it) => (
                        <li key={it.label}>
                          <a
                            href={`#${it.sectionId}`}
                            onClick={goto(it.sectionId)}
                          >
                            {it.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              {NAV[hoverIdx].promo && (
                <a
                  className="mega-promo"
                  href={`#${NAV[hoverIdx].promo!.sectionId}`}
                  onClick={goto(NAV[hoverIdx].promo!.sectionId)}
                  style={{
                    backgroundImage: `url(${NAV[hoverIdx].promo!.img})`,
                  }}
                >
                  <span className="promo-label">
                    {NAV[hoverIdx].promo!.label}
                  </span>
                </a>
              )}
            </div>
          )}
        </nav>
      </div>
    </>
  );
}
