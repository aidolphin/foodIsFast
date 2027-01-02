"use client";
import { useEffect, useMemo, useState } from "react";
import { MapPin, Minus, Phone, Plus, Search, ShoppingBag, Trash2, X, Zap } from "lucide-react";
import { defaultFoods } from "../lib/foods";
import { useCart } from "../components/cart-context";
import { Reviews } from "../components/reviews";

const emoji = (c: string) =>
  c === "Mo:Mo" ? "🥟" : c === "Burger" ? "🍔" : c === "Roll" ? "🌯" : c === "Thukpa" ? "🍲" : c === "Noodles" ? "🍜" : c === "Meet & Chicken Snacks" ? "🍗" : c === "Street food" ? "🥣" : c === "Cold Drinks & Lassi" ? "🥤" : c === "Hot Beverages" ? "☕" : c === "Drinks" ? "🥤" : "🍟";

export default function Home() {
  const {
    foods, setFoods, cart, change, removeFromCart, addToCart,
    open, setOpen, checkout, setCheckout,
    address, setAddress, hasLocation, setHasLocation, locBusy, setLocBusy, send, count, total,
  } = useCart();

  useEffect(() => {
    fetch("/api/foods")
      .then((r) => r.json())
      .then((d) => {
        if (d.foods?.length)
          setFoods(
            d.foods.map((x: { name: string; category: string; price: number; note?: string; image?: string; description?: string; ingredients?: string }, i: number) => ({
              id: i + 1, name: String(x.name), category: String(x.category), price: Number(x.price),
              note: x.note, image: x.image, description: x.description, ingredients: x.ingredients,
            }))
          );
      })
      .catch(() => {});
  }, [setFoods]);

  const cats = ["All", ...new Set(foods.map((x) => x.category))];
  const [cat, setCat] = useState("All"), [q, setQ] = useState("");
  const shown = useMemo(() => foods.filter((x) => (cat === "All" || x.category === cat) && x.name.toLowerCase().includes(q.toLowerCase())), [cat, q, foods]);

  const getLocation = () => {
    if (!navigator.geolocation) { alert("Geolocation not supported by your browser"); return; }
    setLocBusy(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => { setAddress(`${pos.coords.latitude.toFixed(6)}, ${pos.coords.longitude.toFixed(6)}`); setHasLocation(true); setLocBusy(false); },
      () => setLocBusy(false)
    );
  };

  return (
    <main>
      <section className="hero" id="home"><div className="heroCopy"><div className="eyebrow">Pokhara&apos;s late-night fast food</div><h1>Hot food.<br/><em>Here in a flash.</em></h1><p>Fresh Mo:Mo, burgers, rolls and street-food favourites delivered from Gairapatan to your door. Every dish is cooked to order, packed with flavour, and brought to you hot — because great food deserves a fast ride.</p><div className="heroButtons"><a className="primary" href="#menu"><Zap fill="currentColor" />Order food now</a><a className="secondary" href="https://share.google/6BatWZGNKdDSpaNTy" target="_blank" rel="noopener noreferrer"><MapPin />Find us</a><a className="secondary" href="https://share.google/vX9pjExMLOpfSdEET" target="_blank" rel="noopener noreferrer">★ Google reviews</a></div><div className="trust"><div><b>5★</b><small>Customer reviews</small></div><div><b>Fresh</b><small>Made to order</small></div><div><b>Late</b><small>Open until 4 AM*</small></div></div><div className="trust"><div><b>★</b><small><a href="https://share.google/vX9pjExMLOpfSdEET" target="_blank" rel="noopener noreferrer">Google reviews</a></small></div></div></div><div className="heroPic"><div className="heroMid"><span className="heroSym">🛵</span><span>FOODISFAST</span><span className="heroSym">🍔</span></div><div className="speed"><Zap fill="currentColor" /><span><b>FAST DELIVERY</b><small>Across nearby Pokhara</small></span></div><div className="float"><small>Most ordered</small><b>Crunchy Mo:Mo</b><span>Rs. 190</span></div></div></section>

      <section className="menu" id="menu"><div className="sectionHead"><div><span>CHOOSE YOUR CRAVING</span><h2>What are you hungry for?</h2></div><label className="search"><Search /><input aria-label="Search menu" placeholder="Search the menu" value={q} onChange={(e) => setQ(e.target.value)} /></label></div><div className="cats">{cats.map((c) => <button key={c} className={cat === c ? "active" : ""} onClick={() => setCat(c)}>{c}</button>)}</div><div className="grid">{shown.map((x) => <article className="food" key={x.id}><div className="foodIcon">{x.image ? <img src={x.image} alt={x.name} /> : emoji(x.category)}</div><div className="foodInfo"><h3>{x.name}</h3><p>{x.category} • {x.note || "Freshly prepared"}</p>{x.description && <p>{x.description}</p>}{x.ingredients && <p>Ingredients: {x.ingredients}</p>}<div><b>Rs. {x.price}</b>{cart[x.id] ? <div className="qty"><button onClick={() => cart[x.id] === 1 ? removeFromCart(x.id) : change(x.id, -1)}><Minus /></button><span>{cart[x.id]}</span><button onClick={() => change(x.id, 1)}><Plus /></button></div> : <button className="add" onClick={() => addToCart(x.id)}><Plus />Add</button>}</div></div></article>)}</div>{!shown.length && <div className="empty">No item found. Try another search.</div>}</section>

      <section className="steps" id="delivery"><div><Zap fill="currentColor" /><span><small>ORDER</small><b>Pick your favourites</b></span></div><div><MapPin /><span><small>ADDRESS</small><b>Tell us where you are</b></span></div><div><ShoppingBag /><span><small>DELIVERY</small><b>We confirm and bring it</b></span></div></section>

      <section className="aboutTeaser" id="about">
        <div className="aboutTeaserCopy">
          <span className="kicker">THE KING OF CRAVINGS</span>
          <h2>Local flavour.<br/>Serious speed.</h2>
          <p>Orico One serves Pokhara&apos;s favourite fast-food comfort dishes at fair prices. Every order is cooked fresh, packed with care, and confirmed directly with our team — so you always know what is on its way.</p>
          <p>From juicy chicken rolls and crispy momo to cheesy burgers and warm thukpa, our menu is built for cravings at any hour. We are open late, we deliver fast, and we love feeding Pokhara.</p>
          <div className="hours"><b>Open daily, 360 days</b><span>11:00 AM – 3:00 AM<br/>Lightning-fast delivery</span></div>
          <a className="primary" href="/about" style={{ marginTop: 24, display: "inline-flex" }}>Meet the team</a>
        </div>
        <blockquote>
          <div>★★★★★</div>
          “Quality ra taste dubai 10/10 xa. Highly recommended for food lovers.”
          <span>— Sargam Adhikari</span>
        </blockquote>
      </section>

      <Reviews />

      {count > 0 && <button className="mobileCart" onClick={() => setOpen(true)}><span><ShoppingBag /> {count} items</span><b>View cart • Rs. {total}</b></button>}
    </main>
  );
}
