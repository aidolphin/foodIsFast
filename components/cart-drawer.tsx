"use client";
import { useCart } from "./cart-context";
import { MapPin, Minus, Phone, Plus, Search, ShoppingBag, Trash2, X, Zap } from "lucide-react";

export function CartDrawer() {
  const {
    foods, cart, count, total, open, setOpen, checkout, setCheckout,
    change, removeFromCart, address, setAddress, hasLocation, setHasLocation,
    locBusy, setLocBusy, send,
  } = useCart();

  const selected = foods.filter((x) => cart[x.id]);

  const getLocation = () => {
    if (!navigator.geolocation) { alert("Geolocation not supported by your browser"); return; }
    setLocBusy(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setAddress(`${pos.coords.latitude.toFixed(6)}, ${pos.coords.longitude.toFixed(6)}`);
        setHasLocation(true);
        setLocBusy(false);
      },
      () => setLocBusy(false)
    );
  };

  if (!open) return null;

  return (
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}>
      <aside aria-label="Your cart">
        {!checkout ? (
          <>
            <div className="cartHead">
              <div><small>YOUR ORDER</small><h2>Cart ({count})</h2></div>
              <button onClick={() => setOpen(false)}><X /></button>
            </div>
            <div className="cartList">
              {selected.length ? selected.map((x) => (
                <div className="cartItem" key={x.id}>
                  <div><b>{x.name}</b><small>Rs. {x.price} each</small></div>
                  <div className="qty">
                    <button onClick={() => cart[x.id] === 1 ? removeFromCart(x.id) : change(x.id, -1)}>{cart[x.id] === 1 ? <Trash2 /> : <Minus />}</button>
                    <span>{cart[x.id]}</span>
                    <button onClick={() => change(x.id, 1)}><Plus /></button>
                  </div>
                  <b>Rs. {x.price * cart[x.id]}</b>
                </div>
              )) : (
                <div className="cartEmpty"><ShoppingBag /><h3>Your cart is empty</h3><p>Add something delicious from the menu.</p></div>
              )}
            </div>
            {selected.length > 0 && (
              <div className="summary">
                <p><span>Food total</span><b>Rs. {total}</b></p>
                <p><span>Delivery charge</span><b>Confirmed by restaurant</b></p>
                <small>Final delivery time and charge depend on your location.</small>
                <button className="checkout" onClick={() => setCheckout(true)}>Continue to delivery <Zap fill="currentColor" /></button>
              </div>
            )}
          </>
        ) : (
          <form action={send}>
            <button type="button" className="back" onClick={() => setCheckout(false)}>← Back to cart</button>
            <h2>Delivery details</h2>
            <p>We will open WhatsApp with your complete order for confirmation.</p>
            <label>Full name (optional)<input name="name" placeholder="Your name" /></label>
            <label>Phone number (optional)<input name="phone" inputMode="tel" pattern="[0-9+ -]{7,15}" placeholder="98XXXXXXXX" /></label>
            <label>Delivery address (auto-filled from location or type manually)
              <textarea name="address" rows={3} placeholder="Use GPS location below or type your address"
                value={address}
                onChange={(e) => { setAddress(e.target.value); if (e.target.value.trim()) setHasLocation(true); }}
              />
            </label>
            <button type="button" className="checkout" disabled={locBusy} onClick={getLocation}>
              {locBusy ? "Getting location…" : "Use my current location"}
            </button>
            <button type="submit" className="checkout" style={{ background: "#171510", marginTop: 12 }}>
              Send order on WhatsApp <Zap fill="currentColor" />
            </button>
          </form>
        )}
      </aside>
    </div>
  );
}
