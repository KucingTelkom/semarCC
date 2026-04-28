"use client";
import { useState } from "react";

const capabilities = [
  {
    num: "01",
    title: "Concert Productions",
    body: "From chamber recitals to full symphonic evenings — curated programs that transform a venue into a living work of art.",
    color: "#3a2620",
    tag: "Concert",
    href: "/#programs",
  },
  {
    num: "02",
    title: "Corporate & Brand Events",
    body: "Product launches, state dinners, galas, and brand activations scored by seventy-six live musicians.",
    color: "#2a1f2a",
    tag: "Corporate",
    href: "/#programs",
  },
  {
    num: "03",
    title: "Worship Music Collaborations",
    body: "Sacred gatherings, liturgical commissions, and worship productions that move congregations and capture hearts.",
    color: "#1f2a35",
    tag: "Worship",
    href: "/#programs",
  },
  {
    num: "04",
    title: "Bespoke Commissions",
    body: "A piece composed or arranged exclusively for your brief — your story, your moment, your orchestra.",
    color: "#2c2419",
    tag: "Commission",
    href: "/collaborate",
  },
];

function CapTile({ cap, i }) {
  const [hover, setHover] = useState(false);
  return (
    <a
      href={cap.href}
      className="hoverable"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: "block",
        padding: "48px 36px",
        background: hover ? cap.color : "var(--ink-3)",
        border: "1px solid var(--rule)",
        borderRadius: 8,
        transition: "background 300ms ease, transform 200ms ease",
        transform: hover ? "translateY(-4px)" : "translateY(0)",
        textDecoration: "none",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 32 }}>
        <div className="meta" style={{ fontSize: 11 }}>{cap.num} / 04</div>
        <span style={{
          padding: "4px 10px", border: "1px solid var(--rule-strong)",
          borderRadius: 999, fontFamily: "var(--mono)", fontSize: 9,
          letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--ivory-dim)",
        }}>{cap.tag}</span>
      </div>
      <div className="display" style={{
        fontSize: "clamp(28px, 3vw, 44px)",
        lineHeight: 1.05,
        marginBottom: 20,
        color: hover ? "var(--ivory)" : "var(--ivory)",
      }}>
        {cap.title.split(" & ").map((part, pi) => (
          <span key={pi}>
            {part}{pi === 0 && cap.title.includes(" & ") ? (
              <><span className="display-italic" style={{ color: "var(--gold)" }}> &amp;</span><br /></>
            ) : null}
          </span>
        ))}
        {!cap.title.includes(" & ") && cap.title}
      </div>
      <p style={{
        fontFamily: "var(--sans)", fontSize: 14, lineHeight: 1.65,
        color: "var(--ivory-dim)", margin: 0,
      }}>{cap.body}</p>
      <div style={{
        marginTop: 36, display: "flex", alignItems: "center", gap: 8,
        fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.1em",
        textTransform: "uppercase", color: "var(--gold)",
        opacity: hover ? 1 : 0.6, transition: "opacity 200ms ease",
      }}>
        Explore <span style={{ display: "inline-block", transition: "transform 200ms ease", transform: hover ? "translateX(6px)" : "none" }}>→</span>
      </div>
    </a>
  );
}

export default function CapabilitiesStrip() {
  return (
    <section style={{ padding: "120px 0", borderTop: "1px solid var(--rule)" }}>
      <div className="container-wide">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 24, marginBottom: 64 }}>
          <div>
            <div className="eyebrow reveal" style={{ marginBottom: 20 }}>What We Do</div>
            <h2 className="display reveal" style={{ fontSize: "clamp(40px, 6vw, 80px)", margin: 0 }}>
              Four ways to<br />
              <span className="display-italic" style={{ color: "var(--gold)" }}>work with us.</span>
            </h2>
          </div>
          <div className="reveal">
            <a href="/collaborate" className="btn btn-ghost hoverable">
              Open the Collaboration Portal <span className="arrow">→</span>
            </a>
          </div>
        </div>

        <div className="reveal caps-grid" style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 16,
        }}>
          {capabilities.map((cap, i) => <CapTile key={cap.num} cap={cap} i={i} />)}
        </div>
      </div>
      <style>{`
        @media (max-width: 1100px) { .caps-grid { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 640px)  { .caps-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
