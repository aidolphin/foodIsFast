"use client";
import { useState } from "react";
import { MapPin, Phone, ShoppingBag, X, Menu, Zap } from "lucide-react";
import { useCart } from "./cart-context";

export function Header() {
  const [nav, setNav] = useState(false);
  const { count, setOpen } = useCart();

  return (
    <header>
      <a className="brand" href="#home">
        <span><b>ORICO ONE</b><small>by Foodisfast</small></span>
      </a>
      <nav className={nav ? "show" : ""}>
        <a href="#menu" onClick={() => setNav(false)}>Menu</a>
        <a href="/delivery" onClick={() => setNav(false)}>Delivery</a>
        <a href="/about" onClick={() => setNav(false)}>About</a>
        <a href="/contact" onClick={() => setNav(false)}>Contact</a>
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
