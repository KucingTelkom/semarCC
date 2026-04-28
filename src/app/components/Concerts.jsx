"use client";
import { useState, useEffect } from "react";
import ConcertRow from "./ConcertRow";

import { initPrograms as allPrograms } from "../admin/_data";

const years = ["2026", "2025", "2024", "All"];
const engagementFilters = ["All Types", "Concert", "Corporate", "Worship", "Festival"];

/* ── Program Detail Modal ───────────────────────────── */
function ProgramModal({ program, onClose }) {
  const [imgError, setImgError] = useState(false);
  const imageSlug = program.title.toLowerCase().replace(/\s+/g, "-");
  const imageSrc = `/images/concerts/${imageSlug}.jpg`;

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      style={{
        position: "fixed", inset: 0, zIndex: 1000,
        background: "rgba(11,11,13,0.92)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: 24,
        animation: "lightbox-in 280ms cubic-bezier(.2,.7,.2,1) both",
      }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "var(--ink-2)",
          border: "1px solid var(--rule-strong)",
          borderRadius: 12,
          maxWidth: 920, width: "100%",
          maxHeight: "90vh", overflow: "auto",
          display: "grid", gridTemplateColumns: "1fr 1.1fr",
        }}
      >
        {/* Left — image */}
        <div style={{ position: "relative", minHeight: 420, background: `linear-gradient(160deg, ${program.color} 0%, #0e0e12 100%)` }}>
          {!imgError && (
            <img
              src={imageSrc}
              alt={program.title}
              onError={() => setImgError(true)}
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
            />
          )}
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(to right, transparent 60%, var(--ink-2) 100%)",
          }} />
          {/* Status badge */}
          <div style={{ position: "absolute", top: 20, left: 20 }}>
            <span style={{
              padding: "5px 12px",
              background: program.status === "Upcoming" ? "rgba(201,161,76,0.2)" : "rgba(243,236,223,0.08)",
              border: `1px solid ${program.status === "Upcoming" ? "rgba(201,161,76,0.5)" : "var(--rule)"}`,
              borderRadius: 999, fontFamily: "var(--mono)", fontSize: 9, letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: program.status === "Upcoming" ? "var(--gold)" : "var(--ivory-dim)",
            }}>
              {program.isSignature ? "Signature Program" : program.status}
            </span>
          </div>
        </div>

        {/* Right — info */}
        <div style={{ padding: "40px 36px", display: "flex", flexDirection: "column", gap: 0 }}>
          {/* Close */}
          <button
            onClick={onClose}
            className="hoverable"
            aria-label="Close"
            style={{
              alignSelf: "flex-end", background: "transparent", border: "1px solid var(--rule-strong)",
              borderRadius: "50%", width: 36, height: 36, color: "var(--ivory-dim)",
              fontFamily: "var(--mono)", fontSize: 14, marginBottom: 28, cursor: "none",
            }}
          >✕</button>

          <div className="eyebrow" style={{ marginBottom: 12 }}>§ {program.n} — {program.engagementType}</div>
          <h2 className="display" style={{ fontSize: "clamp(32px, 4vw, 52px)", margin: "0 0 8px", lineHeight: 1 }}>
            {program.title.replace(program.italic, "")}
            <span className="display-italic" style={{ color: "var(--gold)" }}>{program.italic}</span>
          </h2>
          <div className="meta" style={{ marginBottom: 24, color: "var(--ivory-dim)" }}>{program.tagline}</div>

          <div style={{ display: "flex", gap: 24, marginBottom: 28 }}>
            <div>
              <div className="eyebrow" style={{ marginBottom: 4 }}>Date</div>
              <div style={{ fontFamily: "var(--mono)", fontSize: 13 }}>{program.date}</div>
              <div className="meta" style={{ marginTop: 2 }}>{program.day} · {program.time}</div>
            </div>
            <div>
              <div className="eyebrow" style={{ marginBottom: 4 }}>Venue</div>
              <div style={{ fontFamily: "var(--serif)", fontSize: 16 }}>{program.venue}</div>
            </div>
          </div>

          <p style={{
            fontFamily: "var(--sans)", fontSize: 15, lineHeight: 1.7,
            color: "var(--ivory-dim)", margin: "0 0 32px",
          }}>
            {program.description}
          </p>

          {/* Detail Acara */}
          <div style={{ marginBottom: 24 }}>
            <div className="eyebrow" style={{ marginBottom: 12 }}>Detail Acara</div>
            <div style={{ display: "grid", gap: 8, fontFamily: "var(--sans)", fontSize: 13, color: "var(--ivory-dim)" }}>
              <div><strong style={{ color: "var(--ivory)" }}>Theme:</strong> {program.theme}</div>
              <div><strong style={{ color: "var(--ivory)" }}>Location:</strong> {program.location}</div>
              <div><strong style={{ color: "var(--ivory)" }}>Documentation:</strong> {program.documentation}</div>
            </div>
          </div>

          {/* Galeri Dokumentasi */}
          {program.gallery && program.gallery.length > 0 && (
            <div>
              <div className="eyebrow" style={{ marginBottom: 12 }}>Dokumentasi Kegiatan</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
                {program.gallery.map((img, idx) => (
                  <div key={idx} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    <div style={{ 
                      width: "100%", aspectRatio: "4/3", background: "rgba(243,236,223,0.04)", 
                      border: "1px solid var(--rule-strong)", borderRadius: 4, overflow: "hidden" 
                    }}>
                      <img src={img.src} alt={img.caption} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    </div>
                    <div style={{ fontFamily: "var(--mono)", fontSize: 9, color: "var(--ivory-dim)", lineHeight: 1.4 }}>{img.caption}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      <style>{`
        @keyframes lightbox-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @media (max-width: 768px) {
          .program-modal-inner { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

export default function Programs() {
  const [activeYear, setActiveYear] = useState("2026");
  const [activeType, setActiveType] = useState("All Types");
  const [selectedProgram, setSelectedProgram] = useState(null);

  const filtered = allPrograms.filter(p => {
    const yearMatch = activeYear === "All" || p.year === parseInt(activeYear);
    const typeMatch = activeType === "All Types" || p.engagementType === activeType;
    return yearMatch && typeMatch;
  });

  return (
    <section id="programs" style={{ padding: "140px 0 120px", borderTop: "1px solid var(--rule)" }}>
      <div className="container-wide">
        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "flex-end",
          flexWrap: "wrap", gap: 24, marginBottom: 48,
        }}>
          <div>
            <div className="eyebrow reveal" style={{ marginBottom: 24 }}>§ 01 — Program Library</div>
            <h2 className="display reveal" style={{ fontSize: "clamp(48px, 8vw, 120px)", margin: 0 }}>
              Every night<br />
              <span className="display-italic" style={{ color: "var(--gold)" }}>a curated program.</span>
            </h2>
          </div>
          <div className="reveal" style={{ display: "flex", flexDirection: "column", gap: 10, alignItems: "flex-end" }}>
            <div className="section-filters" style={{ display: "flex", gap: 8, alignItems: "center" }}>
              {years.map((y) => (
                <button key={y} className="hoverable" onClick={() => setActiveYear(y)} style={{
                  padding: "8px 14px",
                  background: activeYear === y ? "var(--ivory)" : "transparent",
                  color: activeYear === y ? "var(--ink)" : "var(--ivory)",
                  border: "1px solid var(--rule-strong)",
                  borderRadius: 999, fontSize: 11,
                  letterSpacing: "0.08em", fontFamily: "var(--mono)",
                  transition: "all 200ms ease",
                }}>{y}</button>
              ))}
            </div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", justifyContent: "flex-end" }}>
              {engagementFilters.map((t) => (
                <button key={t} className="hoverable" onClick={() => setActiveType(t)} style={{
                  padding: "6px 12px",
                  background: activeType === t ? "var(--burgundy)" : "transparent",
                  color: activeType === t ? "var(--ivory)" : "var(--ivory-dim)",
                  border: "1px solid var(--rule)",
                  borderRadius: 999, fontSize: 10,
                  letterSpacing: "0.1em", fontFamily: "var(--mono)",
                  textTransform: "uppercase",
                  transition: "all 200ms ease",
                }}>{t}</button>
              ))}
            </div>
          </div>
        </div>

        <div style={{ display: "grid", gap: 0 }}>
          {filtered.map((c, idx) => (
            <ConcertRow key={c.n} c={c} idx={idx} onViewProgram={() => setSelectedProgram(c)} />
          ))}
        </div>

        <div className="reveal" style={{ marginTop: 64, display: "flex", justifyContent: "center" }}>
          <a href="/#programs" className="btn btn-ghost hoverable">
            Explore the full Program Library · 248 programs
            <span className="arrow">→</span>
          </a>
        </div>
      </div>

      {selectedProgram && (
        <ProgramModal program={selectedProgram} onClose={() => setSelectedProgram(null)} />
      )}
    </section>
  );
}
