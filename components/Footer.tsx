"use client";
import { FormEvent, MouseEvent, ReactNode, useState } from "react";
import { useStore } from "./CartContext";

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

type InfoLink = { kind: "info"; label: string; title: string; body: ReactNode };
type LinkSpec =
  | { kind: "scroll"; label: string; sectionId: string }
  | InfoLink;

const CUSTOMER_CARE: LinkSpec[] = [
  {
    kind: "info",
    label: "Help & FAQ",
    title: "Help & FAQ",
    body: (
      <>
        <p>
          Need a hand? Most questions are answered below. For anything else,
          email <strong>care@diesel.example</strong>.
        </p>
        <ul className="modal-list">
          <li>
            <strong>Order changes —</strong> within 1 hour of placing your
            order.
          </li>
          <li>
            <strong>Refunds —</strong> processed within 7 working days.
          </li>
          <li>
            <strong>Stock —</strong> sold-out items occasionally restock.
          </li>
        </ul>
      </>
    ),
  },
  {
    kind: "info",
    label: "Shipping",
    title: "Shipping",
    body: (
      <ul className="modal-list">
        <li>UAE standard delivery — 1-3 working days, free over AED 500.</li>
        <li>GCC express — 2-5 working days.</li>
        <li>International — 5-10 working days, duties calculated at checkout.</li>
      </ul>
    ),
  },
  {
    kind: "info",
    label: "Returns",
    title: "Returns",
    body: (
      <p>
        Free returns within 30 days. Items must be unworn with original tags.
        Final-sale styles cannot be returned.
      </p>
    ),
  },
  {
    kind: "info",
    label: "Order Tracking",
    title: "Order Tracking",
    body: (
      <p>
        Use the tracking link in your shipping confirmation email. Demo
        orders placed here are not actually shipped.
      </p>
    ),
  },
  {
    kind: "info",
    label: "Size Guide",
    title: "Size Guide",
    body: (
      <>
        <p>Diesel denim runs true to size. Choose your usual waist (in).</p>
        <ul className="modal-list">
          <li>28 — XS</li>
          <li>30 — S</li>
          <li>32 — M</li>
          <li>34 — L</li>
          <li>36 — XL</li>
        </ul>
      </>
    ),
  },
];

const ABOUT: LinkSpec[] = [
  {
    kind: "info",
    label: "Our Story",
    title: "Our Story",
    body: (
      <p>
        Diesel was founded in 1978 in Italy. This is a non-affiliated demo
        clone built with Next.js for educational purposes.
      </p>
    ),
  },
  {
    kind: "info",
    label: "Sustainability",
    title: "Sustainability",
    body: (
      <p>
        We partner with mills using recycled cotton and water-saving wash
        techniques. Reissues use deadstock fabrics where possible.
      </p>
    ),
  },
  {
    kind: "info",
    label: "Careers",
    title: "Careers",
    body: <p>Open roles posted at careers.diesel.example. Demo only.</p>,
  },
  {
    kind: "info",
    label: "Press",
    title: "Press",
    body: (
      <p>
        Press enquiries: <strong>press@diesel.example</strong>.
      </p>
    ),
  },
];

const STORES: LinkSpec[] = [
  {
    kind: "info",
    label: "Dubai Mall",
    title: "Diesel — Dubai Mall",
    body: (
      <ul className="modal-list">
        <li>Level 2, Fashion Avenue</li>
        <li>Open daily, 10:00 – 00:00</li>
        <li>+971 4 000 0000</li>
      </ul>
    ),
  },
  {
    kind: "info",
    label: "Mall of Emirates",
    title: "Diesel — Mall of the Emirates",
    body: (
      <ul className="modal-list">
        <li>Ground Floor, Galeries Lafayette wing</li>
        <li>Open daily, 10:00 – 00:00</li>
        <li>+971 4 000 0001</li>
      </ul>
    ),
  },
  {
    kind: "info",
    label: "Yas Mall",
    title: "Diesel — Yas Mall",
    body: (
      <ul className="modal-list">
        <li>First Floor, Yas Island</li>
        <li>Open daily, 10:00 – 23:00</li>
        <li>+971 2 000 0002</li>
      </ul>
    ),
  },
  {
    kind: "info",
    label: "Store Locator",
    title: "Store Locator",
    body: (
      <p>
        Three flagship stores across the UAE. See above for addresses. Demo
        only — call ahead before visiting in real life.
      </p>
    ),
  },
];

const FOLLOW: LinkSpec[] = [
  {
    kind: "info",
    label: "Instagram",
    title: "Follow on Instagram",
    body: <p>@dieseluae — daily looks, drops and lookbooks.</p>,
  },
  {
    kind: "info",
    label: "TikTok",
    title: "Follow on TikTok",
    body: <p>@diesel — campaign cuts and behind-the-seams.</p>,
  },
  {
    kind: "info",
    label: "YouTube",
    title: "Follow on YouTube",
    body: <p>youtube.com/diesel — campaign films and runway shows.</p>,
  },
  {
    kind: "info",
    label: "Facebook",
    title: "Follow on Facebook",
    body: <p>facebook.com/diesel — community and events.</p>,
  },
];

const LEGAL: InfoLink[] = [
  {
    kind: "info",
    label: "Privacy",
    title: "Privacy",
    body: (
      <p>
        This is a demo project. No personal data is collected, stored or
        transmitted to a server.
      </p>
    ),
  },
  {
    kind: "info",
    label: "Cookies",
    title: "Cookies",
    body: <p>This site does not set tracking cookies.</p>,
  },
  {
    kind: "info",
    label: "Terms",
    title: "Terms",
    body: (
      <p>
        Demo project. Not affiliated with Diesel S.p.A. Trademarks belong to
        their respective owners.
      </p>
    ),
  },
];

function FooterLinks({ items }: { items: LinkSpec[] }) {
  const { setInfo } = useStore();
  return (
    <ul>
      {items.map((it) => (
        <li key={it.label}>
          {it.kind === "info" ? (
            <button
              className="footer-link"
              onClick={() => setInfo({ title: it.title, body: it.body })}
            >
              {it.label}
            </button>
          ) : (
            <a
              href={`#${it.sectionId}`}
              onClick={(e: MouseEvent) => {
                e.preventDefault();
                scrollToId(it.sectionId);
              }}
            >
              {it.label}
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}

export default function Footer() {
  const { setInfo, pushToast } = useStore();
  const [subscribed, setSubscribed] = useState(false);

  const subscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email") ?? "");
    setSubscribed(true);
    pushToast(`Subscribed: ${email}`);
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="newsletter">
          <h5>Sign Up for Diesel Updates</h5>
          <p style={{ color: "#aaa", fontSize: 12, marginBottom: 14 }}>
            Be first to know about new drops, exclusive offers and events.
          </p>
          {subscribed ? (
            <div className="subscribe-success" role="status">
              <strong>Thanks for subscribing!</strong>
              <span>
                Check your inbox for a welcome offer.
              </span>
              <button
                className="subscribe-again"
                onClick={() => setSubscribed(false)}
              >
                Use a different email
              </button>
            </div>
          ) : (
            <form onSubmit={subscribe}>
              <input
                name="email"
                type="email"
                placeholder="Email address"
                required
                autoComplete="email"
              />
              <button type="submit">Subscribe</button>
            </form>
          )}
        </div>
        <div>
          <h5>Customer Care</h5>
          <FooterLinks items={CUSTOMER_CARE} />
        </div>
        <div>
          <h5>About Diesel</h5>
          <FooterLinks items={ABOUT} />
        </div>
        <div>
          <h5>Stores</h5>
          <FooterLinks items={STORES} />
        </div>
        <div>
          <h5>Follow</h5>
          <FooterLinks items={FOLLOW} />
        </div>
      </div>
      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} Diesel UAE Clone — Demo project, not
          affiliated with Diesel S.p.A.
        </span>
        <span className="footer-legal">
          {LEGAL.map((it, i) => (
            <span key={it.label}>
              {i > 0 && " · "}
              <button
                className="footer-link"
                onClick={() => setInfo({ title: it.title, body: it.body })}
              >
                {it.label}
              </button>
            </span>
          ))}
        </span>
      </div>
    </footer>
  );
}
