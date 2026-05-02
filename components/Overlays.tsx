"use client";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { useStore } from "./CartContext";
import { PRODUCTS, CATEGORIES, Product, findProduct } from "./catalog";

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Overlays() {
  return (
    <>
      <SearchOverlay />
      <AccountDrawer />
      <WishlistDrawer />
      <CartDrawer />
      <QuickViewModal />
      <InfoModal />
      <Toast />
    </>
  );
}

function Backdrop({ onClick }: { onClick: () => void }) {
  return <div className="ov-backdrop" onClick={onClick} aria-hidden="true" />;
}

/* ============ SEARCH ============ */
function SearchOverlay() {
  const { drawer, setDrawer, setQuickView } = useStore();
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const open = drawer === "search";

  useEffect(() => {
    if (open) {
      setQ("");
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return { products: [], cats: [] as typeof CATEGORIES };
    const products = PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.meta.toLowerCase().includes(term) ||
        p.category.includes(term) ||
        p.tags.some((t) => t.includes(term)),
    ).slice(0, 6);
    const cats = CATEGORIES.filter((c) =>
      c.label.toLowerCase().includes(term),
    );
    return { products, cats };
  }, [q]);

  const suggestions = ["denim", "1985 larkee", "men", "women", "sale"];

  if (!open) return null;
  return (
    <div className="search-overlay" role="dialog" aria-label="Search">
      <Backdrop onClick={() => setDrawer(null)} />
      <div className="search-panel">
        <div className="search-bar">
          <span className="search-icon">⌕</span>
          <input
            ref={inputRef}
            className="search-input"
            placeholder="Search products, categories, fits…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label="Search query"
          />
          <button
            className="search-close"
            onClick={() => setDrawer(null)}
            aria-label="Close search"
          >
            ×
          </button>
        </div>
        <div className="search-body">
          {!q.trim() && (
            <div className="search-suggestions">
              <h5>Popular Searches</h5>
              <div className="search-chips">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    className="search-chip"
                    onClick={() => setQ(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
          {q.trim() && (
            <>
              {results.cats.length > 0 && (
                <div className="search-section">
                  <h5>Categories</h5>
                  <ul className="search-cat-list">
                    {results.cats.map((c) => (
                      <li key={c.id}>
                        <button
                          onClick={() => {
                            setDrawer(null);
                            setTimeout(() => scrollToId(c.sectionId), 100);
                          }}
                        >
                          {c.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="search-section">
                <h5>
                  Products{" "}
                  <span className="search-count">
                    ({results.products.length})
                  </span>
                </h5>
                {results.products.length === 0 ? (
                  <p className="search-empty">
                    No products match &ldquo;{q}&rdquo;.
                  </p>
                ) : (
                  <div className="search-results">
                    {results.products.map((p) => (
                      <button
                        key={p.id}
                        className="search-result"
                        onClick={() => {
                          setDrawer(null);
                          setQuickView(p);
                        }}
                      >
                        <span
                          className="sr-img"
                          style={{ backgroundImage: `url(${p.image})` }}
                        />
                        <span className="sr-info">
                          <span className="sr-name">{p.name}</span>
                          <span className="sr-meta">{p.meta}</span>
                          <span className="sr-price">AED {p.price}</span>
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ============ ACCOUNT ============ */
function AccountDrawer() {
  const { drawer, setDrawer, pushToast } = useStore();
  const [tab, setTab] = useState<"signin" | "register">("signin");
  const open = drawer === "account";

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email") ?? "");
    setDrawer(null);
    pushToast(
      tab === "signin"
        ? `Signed in as ${email}`
        : `Welcome to Diesel, ${email}`,
    );
  };

  if (!open) return null;
  return (
    <>
      <Backdrop onClick={() => setDrawer(null)} />
      <aside
        className="drawer drawer-right"
        role="dialog"
        aria-label="Account"
      >
        <header className="drawer-head">
          <h3>Account</h3>
          <button
            onClick={() => setDrawer(null)}
            aria-label="Close"
            className="drawer-close"
          >
            ×
          </button>
        </header>
        <div className="acct-tabs" role="tablist">
          <button
            role="tab"
            aria-selected={tab === "signin"}
            className={tab === "signin" ? "on" : ""}
            onClick={() => setTab("signin")}
          >
            Sign In
          </button>
          <button
            role="tab"
            aria-selected={tab === "register"}
            className={tab === "register" ? "on" : ""}
            onClick={() => setTab("register")}
          >
            Register
          </button>
        </div>
        <form className="acct-form" onSubmit={submit}>
          {tab === "register" && (
            <label>
              Full name
              <input name="name" required type="text" autoComplete="name" />
            </label>
          )}
          <label>
            Email
            <input
              name="email"
              required
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
            />
          </label>
          <label>
            Password
            <input
              name="password"
              required
              type="password"
              minLength={6}
              autoComplete={
                tab === "signin" ? "current-password" : "new-password"
              }
            />
          </label>
          {tab === "register" && (
            <label className="acct-check">
              <input type="checkbox" name="news" defaultChecked />
              <span>Sign me up for Diesel updates</span>
            </label>
          )}
          <button className="btn btn-red btn-block" type="submit">
            {tab === "signin" ? "Sign In" : "Create Account"}
          </button>
          <p className="acct-note">
            Demo only. No data is sent to a server.
          </p>
        </form>
      </aside>
    </>
  );
}

/* ============ WISHLIST ============ */
function WishlistDrawer() {
  const {
    drawer,
    setDrawer,
    wishlist,
    wishlistToggle,
    cartAdd,
    setQuickView,
  } = useStore();
  const open = drawer === "wishlist";
  const items = wishlist
    .map((id) => findProduct(id))
    .filter((p): p is Product => !!p);

  if (!open) return null;
  return (
    <>
      <Backdrop onClick={() => setDrawer(null)} />
      <aside
        className="drawer drawer-right"
        role="dialog"
        aria-label="Wishlist"
      >
        <header className="drawer-head">
          <h3>Wishlist ({items.length})</h3>
          <button
            onClick={() => setDrawer(null)}
            aria-label="Close"
            className="drawer-close"
          >
            ×
          </button>
        </header>
        {items.length === 0 ? (
          <div className="drawer-empty">
            <p>Your wishlist is empty.</p>
            <p className="muted">
              Tap the heart on any product to save it here.
            </p>
          </div>
        ) : (
          <ul className="wl-list">
            {items.map((p) => (
              <li key={p.id} className="wl-item">
                <span
                  className="wl-img"
                  style={{ backgroundImage: `url(${p.image})` }}
                />
                <div className="wl-info">
                  <div className="wl-name">{p.name}</div>
                  <div className="wl-meta">{p.meta}</div>
                  <div className="wl-price">AED {p.price}</div>
                  <div className="wl-actions">
                    <button
                      className="btn btn-block"
                      onClick={() => {
                        setDrawer(null);
                        setQuickView(p);
                      }}
                    >
                      Quick View
                    </button>
                    <button
                      className="btn btn-red btn-block"
                      onClick={() =>
                        cartAdd({
                          id: p.id,
                          name: p.name,
                          price: p.price,
                          size: p.sizes[0],
                          image: p.image,
                        })
                      }
                    >
                      Add to Bag
                    </button>
                  </div>
                </div>
                <button
                  className="wl-remove"
                  onClick={() => wishlistToggle(p.id)}
                  aria-label={`Remove ${p.name} from wishlist`}
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        )}
      </aside>
    </>
  );
}

/* ============ CART ============ */
function CartDrawer() {
  const {
    drawer,
    setDrawer,
    cart,
    cartTotal,
    cartCount,
    cartRemove,
    cartUpdateQty,
    pushToast,
  } = useStore();
  const [checkout, setCheckout] = useState(false);
  const open = drawer === "cart";

  useEffect(() => {
    if (!open) setCheckout(false);
  }, [open]);

  const placeOrder = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") ?? "");
    setDrawer(null);
    setCheckout(false);
    cart.forEach((it) => cartRemove(it.id, it.size));
    pushToast(`Order placed. Thanks, ${name.split(" ")[0] || "friend"}!`);
  };

  if (!open) return null;
  return (
    <>
      <Backdrop onClick={() => setDrawer(null)} />
      <aside
        className="drawer drawer-right"
        role="dialog"
        aria-label="Shopping bag"
      >
        <header className="drawer-head">
          <h3>{checkout ? "Checkout" : `Bag (${cartCount})`}</h3>
          <button
            onClick={() => {
              if (checkout) setCheckout(false);
              else setDrawer(null);
            }}
            aria-label="Close"
            className="drawer-close"
          >
            {checkout ? "‹" : "×"}
          </button>
        </header>

        {!checkout && cart.length === 0 && (
          <div className="drawer-empty">
            <p>You have no items in your shopping bag.</p>
            <button className="btn btn-block" onClick={() => setDrawer(null)}>
              Continue Shopping
            </button>
          </div>
        )}

        {!checkout && cart.length > 0 && (
          <>
            <ul className="cart-list">
              {cart.map((it) => (
                <li className="cart-row" key={`${it.id}-${it.size ?? ""}`}>
                  {it.image && (
                    <span
                      className="cr-img"
                      style={{ backgroundImage: `url(${it.image})` }}
                    />
                  )}
                  <div className="cr-info">
                    <div className="cr-name">{it.name}</div>
                    <div className="cr-meta">
                      Size {it.size ?? "—"} · AED {it.price}
                    </div>
                    <div className="cr-qty">
                      <button
                        aria-label="Decrease quantity"
                        onClick={() =>
                          cartUpdateQty(it.id, it.size, it.qty - 1)
                        }
                      >
                        −
                      </button>
                      <span>{it.qty}</span>
                      <button
                        aria-label="Increase quantity"
                        onClick={() =>
                          cartUpdateQty(it.id, it.size, it.qty + 1)
                        }
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <button
                    className="cr-remove"
                    onClick={() => cartRemove(it.id, it.size)}
                    aria-label={`Remove ${it.name}`}
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
            <div className="cart-foot">
              <div className="cart-total">
                <span>Subtotal</span>
                <strong>AED {cartTotal.toFixed(0)}</strong>
              </div>
              <button
                className="btn btn-red btn-block"
                onClick={() => setCheckout(true)}
              >
                Checkout
              </button>
              <button
                className="btn btn-block"
                onClick={() => setDrawer(null)}
              >
                Continue Shopping
              </button>
            </div>
          </>
        )}

        {checkout && (
          <form className="checkout-form" onSubmit={placeOrder}>
            <label>
              Full name
              <input name="name" required autoComplete="name" />
            </label>
            <label>
              Email
              <input name="email" type="email" required autoComplete="email" />
            </label>
            <label>
              Address
              <input name="address" required autoComplete="street-address" />
            </label>
            <div className="form-row">
              <label>
                City
                <input name="city" required />
              </label>
              <label>
                Postcode
                <input name="postcode" required />
              </label>
            </div>
            <label>
              Card number (demo)
              <input
                name="card"
                required
                inputMode="numeric"
                pattern="[0-9 ]{12,19}"
                placeholder="4242 4242 4242 4242"
              />
            </label>
            <div className="cart-total">
              <span>Total</span>
              <strong>AED {cartTotal.toFixed(0)}</strong>
            </div>
            <button className="btn btn-red btn-block" type="submit">
              Place Order
            </button>
            <p className="acct-note">Demo only — no payment is taken.</p>
          </form>
        )}
      </aside>
    </>
  );
}

/* ============ QUICK VIEW ============ */
function QuickViewModal() {
  const { quickView, setQuickView, cartAdd, wishlistHas, wishlistToggle } =
    useStore();
  const p = quickView;
  const [size, setSize] = useState<string | null>(null);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setSize(p ? p.sizes[0] : null);
    setQty(1);
  }, [p]);

  if (!p) return null;
  const liked = wishlistHas(p.id);

  return (
    <>
      <Backdrop onClick={() => setQuickView(null)} />
      <div className="modal" role="dialog" aria-label={`${p.name} quick view`}>
        <button
          className="modal-close"
          onClick={() => setQuickView(null)}
          aria-label="Close"
        >
          ×
        </button>
        <div className="qv-grid">
          <div
            className="qv-img"
            style={{ backgroundImage: `url(${p.image})` }}
            role="img"
            aria-label={p.name}
          />
          <div className="qv-body">
            <div className="qv-eyebrow">{p.category.toUpperCase()}</div>
            <h3 className="qv-title">{p.name}</h3>
            <div className="qv-meta">{p.meta}</div>
            <div className="qv-price-row">
              <span className="qv-price">AED {p.price}</span>
              {p.old && <span className="qv-old">AED {p.old}</span>}
            </div>
            {p.description && <p className="qv-desc">{p.description}</p>}
            <div className="qv-sizes-label">Size</div>
            <div
              className="qv-sizes"
              role="radiogroup"
              aria-label="Select size"
            >
              {p.sizes.map((s) => (
                <button
                  key={s}
                  role="radio"
                  aria-checked={size === s}
                  className={`qv-size ${size === s ? "on" : ""}`}
                  onClick={() => setSize(s)}
                >
                  {s}
                </button>
              ))}
            </div>
            <div className="qv-qty-row">
              <span className="qv-sizes-label">Quantity</span>
              <div className="qv-qty">
                <button
                  aria-label="Decrease quantity"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                >
                  −
                </button>
                <span>{qty}</span>
                <button
                  aria-label="Increase quantity"
                  onClick={() => setQty((q) => q + 1)}
                >
                  +
                </button>
              </div>
            </div>
            <div className="qv-actions">
              <button
                className="btn btn-red btn-block"
                onClick={() => {
                  cartAdd({
                    id: p.id,
                    name: p.name,
                    price: p.price,
                    size: size ?? p.sizes[0],
                    image: p.image,
                    qty,
                  });
                  setQuickView(null);
                }}
              >
                Add to Bag
              </button>
              <button
                className={`btn btn-block qv-heart ${liked ? "on" : ""}`}
                onClick={() => wishlistToggle(p.id)}
                aria-pressed={liked}
              >
                {liked ? "♥ Saved" : "♡ Save"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/* ============ INFO ============ */
function InfoModal() {
  const { info, setInfo } = useStore();
  if (!info) return null;
  return (
    <>
      <Backdrop onClick={() => setInfo(null)} />
      <div className="modal modal-info" role="dialog" aria-label={info.title}>
        <button
          className="modal-close"
          onClick={() => setInfo(null)}
          aria-label="Close"
        >
          ×
        </button>
        <h3 className="modal-title">{info.title}</h3>
        <div className="modal-body">{info.body}</div>
        <button className="btn btn-block" onClick={() => setInfo(null)}>
          Close
        </button>
      </div>
    </>
  );
}

/* ============ TOAST ============ */
function Toast() {
  const { toast } = useStore();
  if (!toast) return null;
  return (
    <div className="toast" role="status" aria-live="polite">
      {toast}
    </div>
  );
}
