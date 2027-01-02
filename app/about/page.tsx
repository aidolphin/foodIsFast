import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Orico One - Fast Food Delivery in Pokhara",
  description:
    "Meet the team behind Orico One, your lightning-fast fast food delivery in Pokhara. Co-founders, partners and advisors.",
};

const team = [
  {
    name: "Sargam Adhikari",
    role: "Founder & CEO",
    detail:
      "Founder of ORICO ONE company and co-founder of Food is Fast. CEO of both companies. Leads vision, strategy and day-to-day operations across the brand.",
  },
  {
    name: "Manish Gurung",
    role: "Team",
    detail:
      "Core team member supporting daily operations, customer experience and on-ground coordination at Orico One.",
  },
  {
    name: "Babita Adhikari",
    role: "Operations Manager",
    detail:
      "Operations manager overseeing daily workflows, staff coordination and service quality. Ensures every order is cooked fresh and delivered on time.",
  },
  {
    name: "Janex Gurung",
    role: "Head Chef",
    detail:
      "Head chef with 9 years of experience across Indian continental, Nepali modern and traditional local restaurants (from local to 5-star), and Chinese cuisine. Known for good motivation and strong training, he also advises on hybrid restaurant-café and food-business operations.",
  },
];

const partners = [
  {
    name: "Quantum Leaf Automation",
    role: "Technology Partner",
    detail:
      "Our technology partner powering the digital platform, automation and infrastructure behind Orico One. Visit quantumla.it.com to learn more about their work.",
  },
  {
    name: "Dolphin",
    role: "Founder & CEO | Full-Stack Architect",
    detail:
      "Founder & CEO and Full-Stack Architect. Ventures: Quantum Leaf Automation & UNVR Tech. Tech: Rust, Python, JavaScript. Focus: AI, automation and human-friendly open-source systems. Philosophy: Say 'No' to limits. Build what others won't. Open to investors and visionary collaborations. Co-founder of Food is Fast and advisor to Food is Fast.",
  },
  {
    name: "Samrachana Panta",
    role: "International Business Advisor & Finance Advisor",
    detail:
      "Investment collaborator and advisor supporting international business expansion, finance strategy and growth planning for Orico One.",
  },
];

import { Reviews } from "../../components/reviews";

export default function About() {
  return (
    <main style={{ maxWidth: 1100, margin: "0 auto", padding: "48px 24px 96px" }}>
      <a
        href="/"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          fontWeight: 800,
          color: "#ff5c1a",
          textDecoration: "none",
          marginBottom: 24,
        }}
      >
        ← Back to menu
      </a>

      <section style={{ marginBottom: 56 }}>
        <span
          style={{
            color: "#dd2c14",
            fontWeight: 900,
            fontSize: ".78rem",
            letterSpacing: ".16em",
          }}
        >
          ABOUT US
        </span>
        <h1
          style={{
            fontSize: "clamp(2.2rem, 5vw, 4rem)",
            margin: "12px 0 20px",
            letterSpacing: "-.055em",
            lineHeight: 1,
          }}
        >
          Local flavour. Serious speed.
        </h1>
        <p style={{ color: "#736f65", fontSize: "1.1rem", lineHeight: 1.7, maxWidth: 760 }}>
          Orico One serves Pokhara&apos;s favourite fast-food comfort dishes at fair prices.
          Every order is cooked fresh and confirmed directly with our team. We are proud to be a
          Foodisfast company, bringing lightning-fast delivery across nearby Pokhara.
        </p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 24 }}>
          <a
            href="https://share.google/vX9pjExMLOpfSdEET"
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
            ★ Read our Google reviews
          </a>
          <a
            href="https://share.google/6BatWZGNKdDSpaNTy"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              border: "1px solid #e8e0d1",
              background: "#fff",
              color: "#171510",
              padding: "12px 20px",
              borderRadius: 14,
              fontWeight: 900,
              textDecoration: "none",
            }}
          >
            Find us on Google Maps
          </a>
        </div>
      </section>

      <section style={{ marginBottom: 56 }}>
        <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", margin: "0 0 24px", letterSpacing: "-.04em" }}>
          Our Team
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
          {team.map((m) => (
            <div
              key={m.name}
              style={{
                border: "1px solid #e8e0d1",
                borderRadius: 18,
                padding: 24,
                background: "#fff",
              }}
            >
              <h3 style={{ margin: "0 0 6px", fontSize: "1.2rem" }}>{m.name}</h3>
              <p style={{ margin: "0 0 10px", color: "#ff5c1a", fontWeight: 900, fontSize: ".85rem" }}>
                {m.role}
              </p>
              <p style={{ margin: 0, color: "#736f65", fontSize: ".92rem", lineHeight: 1.6 }}>{m.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ marginBottom: 56 }}>
        <h2 style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", margin: "0 0 24px", letterSpacing: "-.04em" }}>
          Partners & Advisors
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
          {partners.map((p) => (
            <div
              key={p.name}
              style={{
                border: "1px solid #e8e0d1",
                borderRadius: 18,
                padding: 24,
                background: "#fff",
              }}
            >
              <h3 style={{ margin: "0 0 6px", fontSize: "1.1rem" }}>{p.name}</h3>
              <p style={{ margin: "0 0 10px", color: "#ff5c1a", fontWeight: 900, fontSize: ".85rem" }}>{p.role}</p>
              {p.detail && <p style={{ margin: 0, color: "#736f65", fontSize: ".92rem", lineHeight: 1.6 }}>{p.detail}</p>}
            </div>
          ))}
        </div>
      </section>

      <Reviews />

      <section
        style={{
          background: "#171510",
          color: "#fff",
          borderRadius: 24,
          padding: "36px 28px",
        }}
      >
        <h2 style={{ margin: "0 0 12px", fontSize: "clamp(1.6rem, 3vw, 2.2rem)" }}>
          Have a question?
        </h2>
        <p style={{ margin: "0 0 20px", color: "#c8c3b8", lineHeight: 1.6 }}>
          Call or message us and we will confirm availability, delivery charge and arrival time.
        </p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <a
            href="tel:+9779849938844"
            style={{
              background: "#ff5c1a",
              color: "#fff",
              padding: "12px 20px",
              borderRadius: 14,
              fontWeight: 900,
              textDecoration: "none",
            }}
          >
            Call 984-9938844
          </a>
          <a
            href="mailto:oricoone@gmail.com"
            style={{
              border: "1px solid #47443d",
              color: "#fff",
              padding: "12px 20px",
              borderRadius: 14,
              fontWeight: 900,
              textDecoration: "none",
            }}
          >
            Email us
          </a>
        </div>
      </section>
    </main>
  );
}
