"use client";
import { useState } from "react";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import MusicianCard from "../components/MusicianCard";
import { initMusicians } from "../admin/_data";

const filterSections = ["All", "Strings", "Woodwinds", "Brass", "Percussion"];

export default function MusiciansPage() {
  const [activeSection, setActiveSection] = useState("All");

  const filtered = activeSection === "All"
    ? initMusicians
    : initMusicians.filter(m => m.section === activeSection);

  return (
    <>
      <Nav />
      <div style={{ paddingTop: 160, paddingBottom: 120, background: "var(--ink-2)", minHeight: "100vh" }}>
        <div className="container-wide">
          <div className="eyebrow reveal" style={{ marginBottom: 24 }}>The Orchestra</div>
          <h1 className="display reveal" style={{ fontSize: "clamp(48px, 8vw, 120px)", margin: "0 0 64px" }}>
            Meet the <span className="display-italic" style={{ color: "var(--gold)" }}>Musicians.</span>
          </h1>

          {/* Section filter buttons */}
          <div className="reveal section-filters" style={{ display: "flex", gap: 8, marginBottom: 48, flexWrap: "wrap" }}>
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
            {filtered.map((m, i) => <MusicianCard key={m.id} m={m} i={i} />)}
          </div>
        </div>
      </div>
      <Footer />
      <style>{`
        @media (max-width: 900px) {
          .musician-grid { grid-template-columns: 1fr 1fr !important; gap: 16px !important; }
        }
        @media (max-width: 640px) {
          .musician-grid { grid-template-columns: 1fr !important; gap: 16px !important; }
        }
      `}</style>
    </>
  );
}
