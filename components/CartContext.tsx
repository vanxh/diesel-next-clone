"use client";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  ReactNode,
} from "react";
import type { Product } from "./catalog";

export type CartItem = {
  id: string;
  name: string;
  price: number;
  size?: string;
  image?: string;
  qty: number;
};

export type Drawer = "search" | "account" | "wishlist" | "cart" | null;
export type Info = { title: string; body: ReactNode } | null;

type Store = {
  cart: CartItem[];
  cartCount: number;
  cartTotal: number;
  cartAdd: (item: Omit<CartItem, "qty"> & { qty?: number }) => void;
  cartRemove: (id: string, size?: string) => void;
  cartUpdateQty: (id: string, size: string | undefined, qty: number) => void;

  wishlist: string[];
  wishlistToggle: (id: string) => void;
  wishlistHas: (id: string) => boolean;

  drawer: Drawer;
  setDrawer: (d: Drawer) => void;

  quickView: Product | null;
  setQuickView: (p: Product | null) => void;

  info: Info;
  setInfo: (i: Info) => void;

  toast: string | null;
  pushToast: (s: string) => void;
};

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [drawer, setDrawer] = useState<Drawer>(null);
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [info, setInfo] = useState<Info>(null);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cartAdd = useCallback<Store["cartAdd"]>((item) => {
    setCart((prev) => {
      const ex = prev.find(
        (p) => p.id === item.id && p.size === item.size,
      );
      if (ex) {
        return prev.map((p) =>
          p === ex ? { ...p, qty: p.qty + (item.qty ?? 1) } : p,
        );
      }
      return [...prev, { ...item, qty: item.qty ?? 1 }];
    });
    setDrawer("cart");
  }, []);

  const cartRemove = useCallback((id: string, size?: string) => {
    setCart((prev) =>
      prev.filter(
        (p) => !(p.id === id && (size === undefined || p.size === size)),
      ),
    );
  }, []);

  const cartUpdateQty = useCallback(
    (id: string, size: string | undefined, qty: number) => {
      setCart((prev) =>
        prev.flatMap((p) => {
          if (p.id === id && p.size === size) {
            if (qty <= 0) return [];
            return [{ ...p, qty }];
          }
          return [p];
        }),
      );
    },
    [],
  );

  const wishlistToggle = useCallback((id: string) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }, []);
  const wishlistHas = useCallback(
    (id: string) => wishlist.includes(id),
    [wishlist],
  );

  const pushToast = useCallback((s: string) => {
    setToast(s);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2200);
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((a, i) => a + i.qty, 0),
    [cart],
  );
  const cartTotal = useMemo(
    () => cart.reduce((a, i) => a + i.qty * i.price, 0),
    [cart],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (quickView) {
        setQuickView(null);
        return;
      }
      if (info) {
        setInfo(null);
        return;
      }
      if (drawer) {
        setDrawer(null);
        return;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawer, quickView, info]);

  const value = useMemo<Store>(
    () => ({
      cart,
      cartCount,
      cartTotal,
      cartAdd,
      cartRemove,
      cartUpdateQty,
      wishlist,
      wishlistToggle,
      wishlistHas,
      drawer,
      setDrawer,
      quickView,
      setQuickView,
      info,
      setInfo,
      toast,
      pushToast,
    }),
    [
      cart,
      cartCount,
      cartTotal,
      cartAdd,
      cartRemove,
      cartUpdateQty,
      wishlist,
      wishlistToggle,
      wishlistHas,
      drawer,
      quickView,
      info,
      toast,
      pushToast,
    ],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useStore outside StoreProvider");
  return v;
}

export function useCart() {
  const s = useStore();
  return {
    items: s.cart,
    count: s.cartCount,
    total: s.cartTotal,
    add: s.cartAdd,
    remove: s.cartRemove,
    updateQty: s.cartUpdateQty,
    open: s.drawer === "cart",
    setOpen: (v: boolean) => s.setDrawer(v ? "cart" : null),
  };
}
