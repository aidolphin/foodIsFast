import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Delivery | Orico One - Fast Food Delivery in Pokhara",
  description:
    "Fast food delivery in Pokhara. Free delivery within 1km, minimum order Rs 400. Hot food in 30-40 minutes.",
};

export default function Delivery() {
  return (
    <main style={{ maxWidth: 1100, margin: "0 auto", padding: "48px 24px 96px" }}>
      <a href="/" style={{ display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 800, color: "#ff5c1a", textDecoration: "none", marginBottom: 24 }}>
        ← Back to menu
      </a>
      <section style={{ marginBottom: 56 }}>
        <span style={{ color: "#dd2c14", fontWeight: 900, fontSize: ".78rem", letterSpacing: ".16em" }}>DELIVERY</span>
        <h1 style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)", margin: "12px 0 20px", letterSpacing: "-.055em", lineHeight: 1 }}>Hot food. Fast delivery.</h1>
        <p style={{ color: "#736f65", fontSize: "1.1rem", lineHeight: 1.7, maxWidth: 760 }}>Orico One delivers fresh, hot fast food across Pokhara. Every order is cooked to order and confirmed directly with our team. Average delivery time is 30–40 minutes depending on your location and traffic.</p>
      </section>
      <section style={{ marginBottom: 56 }}>
        <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", margin: "0 0 24px", letterSpacing: "-.04em" }}>Delivery Charges</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
          <div style={{ border: "1px solid #e8e0d1", borderRadius: 18, padding: 24, background: "#fff" }}>
            <h3 style={{ margin: "0 0 6px", fontSize: "1.2rem" }}>Free Delivery</h3>
            <p style={{ margin: "0 0 10px", color: "#ff5c1a", fontWeight: 900, fontSize: "1.1rem" }}>Within 1 km</p>
            <p style={{ margin: 0, color: "#736f65", fontSize: ".92rem", lineHeight: 1.6 }}>Orders within 1 km of our restaurant get free delivery. No extra charge.</p>
          </div>
          <div style={{ border: "1px solid #e8e0d1", borderRadius: 18, padding: 24, background: "#fff" }}>
            <h3 style={{ margin: "0 0 6px", fontSize: "1.2rem" }}>Standard Fee</h3>
            <p style={{ margin: "0 0 10px", color: "#ff5c1a", fontWeight: 900, fontSize: "1.1rem" }}>1 km – 3 km</p>
            <p style={{ margin: 0, color: "#736f65", fontSize: ".92rem", lineHeight: 1.6 }}>A small delivery fee applies for orders between 1 km and 3 km. Fee confirmed at order time based on distance.</p>
          </div>
          <div style={{ border: "1px solid #e8e0d1", borderRadius: 18, padding: 24, background: "#fff" }}>
            <h3 style={{ margin: "0 0 6px", fontSize: "1.2rem" }}>Pathao / InDrive</h3>
            <p style={{ margin: "0 0 10px", color: "#ff5c1a", fontWeight: 900, fontSize: "1.1rem" }}>Beyond 3 km</p>
            <p style={{ margin: 0, color: "#736f65", fontSize: ".92rem", lineHeight: 1.6 }}>For distances over 3 km we use Pathao or InDrive. The rider fee is added to your order and confirmed before delivery.</p>
          </div>
        </div>
      </section>
      <section style={{ marginBottom: 56 }}>
        <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", margin: "0 0 24px", letterSpacing: "-.04em" }}>Order Rules</h2>
        <div style={{ border: "1px solid #e8e0d1", borderRadius: 18, padding: 24, background: "#fff" }}>
          <ul style={{ margin: 0, padding: "0 0 0 20px", color: "#736f65", lineHeight: 1.8, fontSize: ".95rem" }}>
            <li><b style={{ color: "#171510" }}>Minimum order:</b> Rs. 400 per delivery</li>
            <li><b style={{ color: "#171510" }}>Delivery time:</b> 30–40 minutes (varies by location and traffic)</li>
            <li><b style={{ color: "#171510" }}>Free delivery:</b> within 1 km of the restaurant</li>
            <li><b style={{ color: "#171510" }}>Standard fee:</b> 1 km – 3 km (confirmed at order)</li>
            <li><b style={{ color: "#171510" }}>Pathao / InDrive:</b> beyond 3 km (rider fee added)</li>
            <li><b style={{ color: "#171510" }}>Payment:</b> Cash on delivery</li>
            <li><b style={{ color: "#171510" }}>Ordering:</b> WhatsApp confirmation required</li>
          </ul>
        </div>
      </section>
      <section style={{ marginBottom: 56 }}>
        <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", margin: "0 0 24px", letterSpacing: "-.04em" }}>How to Order</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16 }}>
          <div style={{ border: "1px solid #e8e0d1", borderRadius: 18, padding: 24, background: "#fff", textAlign: "center" }}>
            <div style={{ fontSize: "2rem", marginBottom: 8 }}>1️⃣</div>
            <h3 style={{ margin: "0 0 6px", fontSize: "1rem" }}>Pick Your Food</h3>
            <p style={{ margin: 0, color: "#736f65", fontSize: ".88rem", lineHeight: 1.6 }}>Browse the menu and add items to your cart.</p>
          </div>
          <div style={{ border: "1px solid #e8e0d1", borderRadius: 18, padding: 24, background: "#fff", textAlign: "center" }}>
            <div style={{ fontSize: "2rem", marginBottom: 8 }}>2️⃣</div>
            <h3 style={{ margin: "0 0 6px", fontSize: "1rem" }}>Enter Details</h3>
            <p style={{ margin: 0, color: "#736f65", fontSize: ".88rem", lineHeight: 1.6 }}>Add your name, phone and delivery address.</p>
          </div>
          <div style={{ border: "1px solid #e8e0d1", borderRadius: 18, padding: 24, background: "#fff", textAlign: "center" }}>
            <div style={{ fontSize: "2rem", marginBottom: 8 }}>3️⃣</div>
            <h3 style={{ margin: "0 0 6px", fontSize: "1rem" }}>WhatsApp Confirm</h3>
            <p style={{ margin: 0, color: "#736f65", fontSize: ".88rem", lineHeight: 1.6 }}>We open WhatsApp with your order for confirmation.</p>
          </div>
          <div style={{ border: "1px solid #e8e0d1", borderRadius: 18, padding: 24, background: "#fff", textAlign: "center" }}>
            <div style={{ fontSize: "2rem", marginBottom: 8 }}>4️⃣</div>
            <h3 style={{ margin: "0 0 6px", fontSize: "1rem" }}>We Deliver</h3>
            <p style={{ margin: 0, color: "#736f65", fontSize: ".88rem", lineHeight: 1.6 }}>Hot food delivered in 30–40 minutes. Pay on delivery.</p>
          </div>
        </div>
      </section>
      <section style={{ background: "#171510", color: "#fff", borderRadius: 24, padding: "36px 28px" }}>
        <h2 style={{ margin: "0 0 12px", fontSize: "clamp(1.6rem, 3vw, 2.2rem)" }}>Ready to order?</h2>
        <p style={{ margin: "0 0 20px", color: "#c8c3b8", lineHeight: 1.6 }}>Call us directly or browse the menu and place your order online.</p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <a href="/" style={{ background: "#ff5c1a", color: "#fff", padding: "12px 20px", borderRadius: 14, fontWeight: 900, textDecoration: "none" }}>View Menu</a>
          <a href="tel:+9779849938844" style={{ border: "1px solid #47443d", color: "#fff", padding: "12px 20px", borderRadius: 14, fontWeight: 900, textDecoration: "none" }}>Call 984-9938844</a>
        </div>
      </section>
    </main>
  );
}
