"use client";
import { useState } from "react";
import MusicianCard from "./MusicianCard";

const sectionData = [
  { name: "Strings", count: 42, color: "#3a2422", role: "STR" },
  { name: "Woodwinds", count: 14, color: "#2a3528", role: "WW" },
  { name: "Brass", count: 12, color: "#3a2e1a", role: "BR" },
  { name: "Percussion", count: 8, color: "#22272f", role: "PER" },
];

import { initMusicians as allMusicians } from "../admin/_data";

const filterSections = ["All", "Strings", "Woodwinds", "Brass", "Percussion"];

export default function Musicians() {
  const [activeSection, setActiveSection] = useState("All");
  const [sectionHover, setSectionHover] = useState(null);

  const filtered = activeSection === "All"
    ? allMusicians
    : allMusicians.filter(m => m.section === activeSection);

  return (
    <section id="musicians" style={{ padding: "140px 0", background: "var(--ink-2)" }}>
      <div className="container-wide">
        <div style={{
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64,
          alignItems: "end", marginBottom: 80,
        }}>
          <div>
            <div className="eyebrow reveal" style={{ marginBottom: 24 }}>§ 02 — The Players</div>
            <h2 className="display reveal" style={{ fontSize: "clamp(48px, 8vw, 120px)", margin: 0 }}>
              <span style={{ color: "var(--ivory)" }}>76 hands.</span><br />
              <span className="display-italic" style={{ color: "var(--gold)" }}>One breath.</span>
            </h2>
          </div>
          <div className="reveal" style={{ maxWidth: 480 }}>
            <p style={{
              fontFamily: "var(--serif)", fontSize: 22, lineHeight: 1.5,
              color: "var(--ivory-dim)", margin: 0,
            }}>
              Each musician is a soloist, a teacher, a listener. Together they form
              the texture you hear from the third row — the warmth of strings, the
              breath of reeds, the patience of percussion.
            </p>
          </div>
        </div>

        {/* Section bars */}
        <div className="reveal" style={{
          display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
          gap: 1, background: "var(--rule)", border: "1px solid var(--rule)", marginBottom: 64,
        }}>
          {sectionData.map((s) => (
            <div key={s.name} className="hoverable" style={{
              padding: "32px 24px", background: sectionHover === s.name ? s.color : "var(--ink-2)",
              position: "relative", cursor: "none", transition: "background 220ms ease",
            }}
              onMouseEnter={() => setSectionHover(s.name)}
              onMouseLeave={() => setSectionHover(null)}
            >
              <div className="meta">{s.role}</div>
              <div className="display" style={{ fontSize: 48, marginTop: 16 }}>{s.count}</div>
              <div style={{ fontFamily: "var(--serif)", fontSize: 22, marginTop: 4 }}>{s.name}</div>
            </div>
          ))}
        </div>

        {/* Section filter buttons */}
        <div className="reveal section-filters" style={{ display: "flex", gap: 8, marginBottom: 32 }}>
          {filterSections.map((s) => (
            <button key={s} className="hoverable" onClick={() => setActiveSection(s)} style={{
              padding: "10px 16px",
              background: activeSection === s ? "var(--ivory)" : "transparent",
              color: activeSection === s ? "var(--ink)" : "var(--ivory)",
              border: "1px solid var(--rule-strong)",
              borderRadius: 999, fontSize: 12,
              letterSpacing: "0.08em", fontFamily: "var(--mono)",
              transition: "all 200ms ease",
            }}>{s}</button>
          ))}
        </div>

        {/* Musician cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }} className="musician-grid">
          {filtered.slice(0, 12).map((m, i) => <MusicianCard key={m.name} m={m} i={i} />)}
        </div>

        <div className="reveal" style={{
          marginTop: 56, display: "flex", justifyContent: "space-between",
          alignItems: "center", flexWrap: "wrap", gap: 16,
        }}>
          <div className="meta">Showing {Math.min(filtered.length, 12)} of {filtered.length} · grouped by principal chair</div>
          {filtered.length > 12 && (
            <a href="/musicians" className="btn btn-ghost hoverable">
              Meet every musician <span className="arrow">→</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
