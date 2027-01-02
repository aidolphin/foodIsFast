"use client";
import { useEffect, useRef } from "react";

const reviews = [
  { name: "dolphin ai", text: "If you're looking for the best fast food in Pokhara, look no further! Orico One is hands down my favorite spot. You absolutely cannot miss the Burger, Mo:Mo, and Crunchy Mo:Mo.", rating: 5, date: "8 months ago" },
  { name: "Avnish Jaishwal", text: "Jhol momo burger and roll very testy also other food like potato corn dog chicken chilly. Highly recommend.", rating: 5, date: "2 months ago" },
  { name: "Rashmee Adhikary", text: "Flavored and great food with positive environment. Especially the momo which was juicy and tasty. Definitely a place worth visiting. Highly recommended!", rating: 5, date: "4 days ago" },
  { name: "Balaram Adhikari", text: "If you're looking for the best Chicken Roll, Momo, and Burger, this is the place! Quality ra taste dubai 10/10 xa. Highly recommended for food lovers.", rating: 5, date: "3 months ago" },
  { name: "Sujana Giri", text: "Tried their chicken roll, burger, and momo, and everything was really good. The food was delicious, fresh, and full of flavour. Definitely worth trying.", rating: 5, date: "4 weeks ago" },
  { name: "Nishan Pdl", text: "Amazing food and a great vibe! We had the Chicken roll and burger and both were absolutely delicious and bursting with flavor. The service was fast. Clean spot with reasonable prices.", rating: 5, date: "2 months ago" },
  { name: "Deepak Bhandari", text: "Best chicken roll in town. Juice chicken and perfectly balanced sauces. Absolutely delicious!", rating: 5, date: "2 months ago" },
  { name: "Samrat Kafle", text: "One of the best food stops in Pokhara! Loved the momo, burger, and especially the chicken roll. Fresh, flavorful, and affordable.", rating: 5, date: "4 weeks ago" },
  { name: "Surakshya Adhikari", text: "This restaurant is very affordable and high maintenance with its service. They provide very yummy and delicious food. Fresh and tasty. Pls visit this restaurant.", rating: 5, date: "2 days ago" },
  { name: "Prabesh Subedi", text: "If you are in Pokhara, you have to try this place! The cheese burger is definitely one of the best I've ever had. Really juicy and the garden area is very peaceful.", rating: 5, date: "7 months ago" },
  { name: "Lochan Rajbanshi", text: "Loved the hospitality here. Food was worth it according to price and very unique taste. 9/10 in overall experience.", rating: 5, date: "2 weeks ago" },
  { name: "Sandesh Bhandari", text: "Great food and fast service. The momo was juicy and flavorful with a great chutney. The burger and rolls have great filling and well seasoned.", rating: 5, date: "1 week ago" },
];

export default function Reviews() {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    let pos = 0;
    const id = setInterval(() => {
      pos += 1;
      if (pos >= el.scrollWidth - el.clientWidth) pos = 0;
      el.scrollTo({ left: pos, behavior: "smooth" });
    }, 30);
    return () => clearInterval(id);
  }, []);

  return (
    <section style={{ padding: "60px 20px", background: "#fff", overflow: "hidden" }}>
      <div style={{ maxWidth: 1296, margin: "0 auto 24px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
        <div>
          <span style={{ color: "#dd2c14", fontWeight: 900, fontSize: ".78rem", letterSpacing: ".16em" }}>CUSTOMER REVIEWS</span>
          <h2 style={{ fontSize: "clamp(2rem, 4.4vw, 4rem)", margin: "9px 0 0", letterSpacing: "-.055em", lineHeight: 1 }}>What our customers say</h2>
        </div>
        <a href="https://share.google/vX9pjExMLOpfSdEET" target="_blank" rel="noopener noreferrer" style={{ color: "#ff5c1a", fontWeight: 900, textDecoration: "none" }}>
          ★ Read all on Google
        </a>
      </div>
      <div
        ref={scrollRef}
        style={{
          display: "flex",
          gap: 16,
          overflowX: "auto",
          scrollBehavior: "smooth",
          paddingBottom: 12,
          scrollbarWidth: "none",
        }}
      >
        {reviews.map((r, i) => (
          <div
            key={i}
            style={{
              minWidth: 300,
              maxWidth: 320,
              flex: "0 0 auto",
              border: "1px solid #e8e0d1",
              borderRadius: 20,
              padding: 20,
              background: "#fffaf0",
            }}
          >
            <div style={{ color: "#ffc400", marginBottom: 10, fontSize: "1rem" }}>
              {"★".repeat(r.rating)}
            </div>
            <p style={{ color: "#736f65", fontSize: ".92rem", lineHeight: 1.6, margin: "0 0 14px", minHeight: 80 }}>
              {r.text}
            </p>
            <div style={{ borderTop: "1px solid #e8e0d1", paddingTop: 12 }}>
              <b style={{ fontSize: ".95rem" }}>{r.name}</b>
              <div style={{ color: "#736f65", fontSize: ".78rem" }}>{r.date}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
