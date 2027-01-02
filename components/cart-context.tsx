"use client";
import { createContext, useContext, useState, type ReactNode, type FormEvent } from "react";
import { MapPin, Minus, Phone, Plus, Search, ShoppingBag, Trash2, X, Zap } from "lucide-react";
import { defaultFoods } from "../lib/foods";

type Food = { id: number; name: string; category: string; price: number; note?: string; image?: string; description?: string; ingredients?: string };

type CartContextValue = {
  foods: Food[];
  cart: Record<number, number>;
  count: number;
  total: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  checkout: boolean;
  setCheckout: (v: boolean) => void;
  change: (id: number, d: number) => void;
  addToCart: (id: number) => void;
  removeFromCart: (id: number) => void;
  setFoods: (f: Food[]) => void;
  address: string;
  setAddress: (v: string) => void;
  hasLocation: boolean;
  setHasLocation: (v: boolean) => void;
  locBusy: boolean;
  setLocBusy: (v: boolean) => void;
  send: (fd: FormData) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [foods, setFoods] = useState<Food[]>(defaultFoods);
  const [cart, setCart] = useState<Record<number, number>>({});
  const [open, setOpen] = useState(false);
  const [checkout, setCheckout] = useState(false);
  const [address, setAddress] = useState("");
  const [hasLocation, setHasLocation] = useState(false);
  const [locBusy, setLocBusy] = useState(false);

  const selected = foods.filter((x) => cart[x.id]);
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const total = selected.reduce((a, x) => a + x.price * cart[x.id], 0);

  const change = (id: number, d: number) =>
    setCart((c) => {
      const n = { ...c, [id]: Math.max(0, (c[id] || 0) + d) };
      if (!n[id]) delete n[id];
      return n;
    });

  const addToCart = (id: number) => setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
  const removeFromCart = (id: number) => setCart((c) => {
    const n = { ...c };
    delete n[id];
    return n;
  });

  const send = (fd: FormData) => {
    const lines = selected.map((x) => `• ${cart[x.id]}× ${x.name} — Rs. ${x.price * cart[x.id]}`);
    const msg = [
      "⚡ NEW ORICO ONE DELIVERY ORDER",
      "",
      ...lines,
      "",
      `Food total: Rs. ${total}`,
      "Delivery charge: Please confirm",
      "",
      `Name: ${fd.get("name") || "Not provided"}`,
      `Phone: ${fd.get("phone") || "Not provided"}`,
      `Address: ${fd.get("address") || "Not captured"}`,
      `Landmark: ${fd.get("landmark") || "—"}`,
      `Notes: ${fd.get("notes") || "—"}`,
      "Payment: Cash on delivery",
      "",
      "Please confirm availability, delivery charge and arrival time.",
    ].join("\n");
    window.open(`https://wa.me/9779849938844?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
  };

  const value: CartContextValue = {
    foods, cart, count, total, open, setOpen, checkout, setCheckout, change, addToCart, removeFromCart, setFoods, address, setAddress, hasLocation, setHasLocation, locBusy, setLocBusy, send,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
