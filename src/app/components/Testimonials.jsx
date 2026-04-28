"use client";
import { useState, useEffect } from "react";

const quotes = [
  { q: "Semar Chamber & Choir did not perform Mahler — they remembered him out loud.", a: "Tempo Magazine", src: "Senandung Senja review · 2025" },
  { q: "An ensemble that listens to itself before it asks the audience to listen.", a: "Jakarta Post", src: "Season closing · 2025" },
  { q: "I came in for an hour and stayed for a season.", a: "Annisa P.", src: "Subscriber, three years running" },
];

export default function Testimonials() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((x) => (x + 1) % quotes.length), 6000);
    return () => clearInterval(id);
  }, []);

  return (
    <section style={{ padding: "160px 0", borderTop: "1px solid var(--rule)" }}>
      <div className="container">
        <div className="eyebrow reveal" style={{ marginBottom: 32 }}>§ 05 — On Record</div>
        <div style={{ position: "relative", minHeight: 360 }}>
          {quotes.map((Q, idx) => (
            <div key={idx} style={{
              position: idx === 0 ? "relative" : "absolute",
              inset: idx === 0 ? "auto" : 0,
              opacity: i === idx ? 1 : 0,
              transform: i === idx ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 700ms ease, transform 700ms ease",
              pointerEvents: i === idx ? "auto" : "none",
            }}>
              <div className="display" style={{
                fontSize: "clamp(36px, 5vw, 76px)",
                lineHeight: 1.15, maxWidth: 1200, position: "relative",
              }}>
                <span style={{ color: "var(--gold)", fontFamily: "var(--serif)", fontStyle: "italic" }}>&ldquo;</span>
                {Q.q}
                <span style={{ color: "var(--gold)", fontFamily: "var(--serif)", fontStyle: "italic" }}>&rdquo;</span>
              </div>
              <div style={{ marginTop: 40, display: "flex", gap: 24, alignItems: "center" }}>
                <div className="meta" style={{ minWidth: 80 }}>
                  {String(idx + 1).padStart(2, "0")} / {String(quotes.length).padStart(2, "0")}
                </div>
                <div>
                  <div style={{ fontFamily: "var(--serif)", fontSize: 22 }}>{Q.a}</div>
                  <div className="meta" style={{ marginTop: 4 }}>{Q.src}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 8, marginTop: 32 }}>
          {quotes.map((_, idx) => (
            <button key={idx} onClick={() => setI(idx)} className="hoverable" style={{
              width: i === idx ? 36 : 14, height: 2,
              background: i === idx ? "var(--gold)" : "var(--rule-strong)",
              border: "none", padding: 0, transition: "all 320ms ease",
            }} />
          ))}
        </div>
      </div>
    </section>
  );
}
