import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | Orico One - Gairapatan, Pokhara",
  description:
    "Contact Orico One in Gairapatan, Pokhara. Address, phone, hours, social media and location details.",
};

export default function Contact() {
  const socials = [
    { name: "Facebook", href: "https://www.facebook.com/oricoone/", icon: "f" },
    { name: "Instagram", href: "https://www.instagram.com/oricoone/", icon: "◎" },
    { name: "TikTok", href: "https://www.tiktok.com/@oricoone", icon: "♪" },
  ];

  return (
    <main style={{ maxWidth: 1100, margin: "0 auto", padding: "48px 24px 96px" }}>
      <a href="/" style={{ display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 800, color: "#ff5c1a", textDecoration: "none", marginBottom: 24 }}>
        ← Back to menu
      </a>

      <section style={{ marginBottom: 56 }}>
        <span style={{ color: "#dd2c14", fontWeight: 900, fontSize: ".78rem", letterSpacing: ".16em" }}>CONTACT</span>
        <h1 style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)", margin: "12px 0 20px", letterSpacing: "-.055em", lineHeight: 1 }}>Find us in Gairapatan.</h1>
        <p style={{ color: "#736f65", fontSize: "1.1rem", lineHeight: 1.7, maxWidth: 760 }}>
          Orico One is located at Gairapatan, Pokhara. Call or message us for availability,
          delivery charge and arrival time.
        </p>
      </section>

      <section style={{ marginBottom: 56 }}>
        <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", margin: "0 0 24px", letterSpacing: "-.04em" }}>Visit Us</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
          <div style={{ border: "1px solid #e8e0d1", borderRadius: 18, padding: 24, background: "#fff" }}>
            <h3 style={{ margin: "0 0 8px", fontSize: "1.05rem" }}>Located in</h3>
            <p style={{ margin: 0, color: "#736f65", fontSize: ".95rem" }}>Gairapatan</p>
          </div>
          <div style={{ border: "1px solid #e8e0d1", borderRadius: 18, padding: 24, background: "#fff" }}>
            <h3 style={{ margin: "0 0 8px", fontSize: "1.05rem" }}>Address</h3>
            <p style={{ margin: 0, color: "#736f65", fontSize: ".95rem", lineHeight: 1.6 }}>4 Gairapatan - Tersapatti Rd, Pokhara, Gandaki Province 33700</p>
          </div>
          <div style={{ border: "1px solid #e8e0d1", borderRadius: 18, padding: 24, background: "#fff" }}>
            <h3 style={{ margin: "0 0 8px", fontSize: "1.05rem" }}>Get there</h3>
            <p style={{ margin: 0, color: "#736f65", fontSize: ".95rem" }}>9 min walk · 55 min by car</p>
          </div>
          <div style={{ border: "1px solid #e8e0d1", borderRadius: 18, padding: 24, background: "#fff" }}>
            <h3 style={{ margin: "0 0 8px", fontSize: "1.05rem" }}>Phone</h3>
            <p style={{ margin: 0, color: "#736f65", fontSize: ".95rem" }}><a href="tel:+9779849938844" style={{ color: "#ff5c1a", fontWeight: 900 }}>984-9938844</a></p>
          </div>
          <div style={{ border: "1px solid #e8e0d1", borderRadius: 18, padding: 24, background: "#fff" }}>
            <h3 style={{ margin: "0 0 8px", fontSize: "1.05rem" }}>Hours</h3>
            <p style={{ margin: 0, color: "#736f65", fontSize: ".95rem" }}>Open · Closes 10 PM</p>
          </div>
          <div style={{ border: "1px solid #e8e0d1", borderRadius: 18, padding: 24, background: "#fff" }}>
            <h3 style={{ margin: "0 0 8px", fontSize: "1.05rem" }}>Price per person</h3>
            <p style={{ margin: 0, color: "#736f65", fontSize: ".95rem" }}>Rs 1–500</p>
          </div>
        </div>
      </section>

      <section style={{ marginBottom: 56 }}>
        <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", margin: "0 0 24px", letterSpacing: "-.04em" }}>Connect With Us</h2>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          {socials.map((s) => (
            <a
              key={s.name}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "#171510",
                color: "#fff",
                padding: "12px 20px",
                borderRadius: 14,
                fontWeight: 900,
                textDecoration: "none",
              }}
            >
              <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 22, height: 22, borderRadius: 6, background: "#ff5c1a", color: "#fff", fontSize: ".9rem" }}>{s.icon}</span>
              {s.name}
            </a>
          ))}
          <a
            href="mailto:oricoone@gmail.com"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "#fff",
              color: "#171510",
              border: "1px solid #e8e0d1",
              padding: "12px 20px",
              borderRadius: 14,
              fontWeight: 900,
              textDecoration: "none",
            }}
          >
            ✉️ oricoone@gmail.com
          </a>
        </div>
      </section>

      <section style={{ marginBottom: 56 }}>
        <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", margin: "0 0 24px", letterSpacing: "-.04em" }}>Call or Message</h2>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <a href="tel:+9779849938844" style={{ background: "#ff5c1a", color: "#fff", padding: "12px 20px", borderRadius: 14, fontWeight: 900, textDecoration: "none" }}>Call 984-9938844</a>
          <a href="https://wa.me/9779849938844" target="_blank" rel="noopener noreferrer" style={{ background: "#fff", color: "#171510", border: "1px solid #e8e0d1", padding: "12px 20px", borderRadius: 14, fontWeight: 900, textDecoration: "none" }}>Message on WhatsApp</a>
        </div>
      </section>

      <section style={{ background: "#171510", color: "#fff", borderRadius: 24, padding: "36px 28px" }}>
        <h2 style={{ margin: "0 0 12px", fontSize: "clamp(1.6rem, 3vw, 2.2rem)" }}>Own this business?</h2>
        <p style={{ margin: "0 0 20px", color: "#c8c3b8", lineHeight: 1.6 }}>
          This business listing is reported by 9 people. Suggest an edit or claim the listing.
        </p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <a href="mailto:oricoone@gmail.com" style={{ background: "#ff5c1a", color: "#fff", padding: "12px 20px", borderRadius: 14, fontWeight: 900, textDecoration: "none" }}>Suggest an edit</a>
          <a href="mailto:oricoone@gmail.com" style={{ border: "1px solid #47443d", color: "#fff", padding: "12px 20px", borderRadius: 14, fontWeight: 900, textDecoration: "none" }}>Own this business</a>
        </div>
      </section>
    </main>
  );
}
