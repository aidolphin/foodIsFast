"use client";
import { useState } from "react";
import { Phone, ShoppingBag, X, Menu, Zap } from "lucide-react";
import { useCart } from "./cart-context";

export function Header() {
  const [nav, setNav] = useState(false);
  const { count, setOpen } = useCart();
  const close = () => setNav(false);

  return (
    <header>
      <a className="brand" href="/">
        <span><b>ORICO ONE</b><small>by Foodisfast</small></span>
      </a>
      <nav className={nav ? "show" : ""}>
        <a href="/#menu" onClick={close}>Menu</a>
        <a href="/delivery" onClick={close}>Delivery</a>
        <a href="/about" onClick={close}>About</a>
        <a href="/contact" onClick={close}>Contact</a>
      </nav>
      <div className="actions">
        <a className="call" href="tel:+9779849938844"><Phone size={18} /><span>Call now</span></a>
        <button className="cartBtn" onClick={() => setOpen(true)}>
          <ShoppingBag size={19} /><span>Cart</span><b>{count}</b>
        </button>
        <button className="navBtn" onClick={() => setNav(!nav)} aria-label="Menu">{nav ? <X /> : <Menu />}</button>
      </div>
    </header>
  );
}

export function TopBar() {
  return (
    <div className="top">
      <Zap size={15} fill="currentColor" />
      Lightning-fast food delivery in Pokhara <span>• Call 984-9938844</span>
    </div>
  );
}
