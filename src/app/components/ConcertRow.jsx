"use client";
import { useState } from "react";

const statusStyle = {
  "Upcoming":        { bg: "rgba(201,161,76,0.15)", color: "var(--gold)", border: "rgba(201,161,76,0.4)" },
  "In the Archive":  { bg: "rgba(243,236,223,0.06)", color: "var(--ivory-dim)", border: "var(--rule)" },
  "Signature Program": { bg: "rgba(107,29,42,0.3)", color: "#d4748a", border: "rgba(107,29,42,0.6)" },
};

const engagementColor = {
  "Concert":   "rgba(201,161,76,0.18)",
  "Corporate": "rgba(107,29,42,0.25)",
  "Worship":   "rgba(31,42,53,0.5)",
  "Festival":  "rgba(44,36,25,0.5)",
};

export default function ProgramRow({ c, idx, onViewProgram }) {
  const [hover, setHover] = useState(false);
  const [imgError, setImgError] = useState(false);
  const imageSlug = c.title.toLowerCase().replace(/\s+/g, "-");
  const imageSrc = `/images/concerts/${imageSlug}.jpg`;

  const badge = c.isSignature ? "Signature Program" : c.status;
  const bs = statusStyle[badge] || statusStyle["In the Archive"];

  const isUpcoming = c.status === "Upcoming";

  return (
    <div
      className="reveal hoverable concert-row"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        position: "relative",
        display: "grid",
        gridTemplateColumns: "60px 1.4fr 200px 220px 1fr 220px",
        gap: 24, padding: "36px 0",
        borderTop: idx === 0 ? "1px solid var(--rule)" : "none",
        borderBottom: "1px solid var(--rule)",
        alignItems: "center",
        transition: "background 320ms ease",
        background: hover ? "rgba(243,236,223,0.02)" : "transparent",
      }}
    >
      {/* hover poster preview */}
      <div className="concert-row-poster" style={{
        position: "absolute", right: 250, top: "50%",
        transform: `translateY(-50%) scale(${hover ? 1 : 0.9})`,
        opacity: hover ? 1 : 0,
        width: 260, height: 340,
        pointerEvents: "none",
        transition: "opacity 320ms ease, transform 320ms ease",
        zIndex: 4,
      }}>
        <div className="ph" data-label={`PROGRAM · ${c.title.toUpperCase()}`} style={{
          width: "100%", height: "100%", borderRadius: 4,
          background: `linear-gradient(160deg, ${c.color} 0%, #0e0e12 100%)`,
          border: "1px solid var(--rule-strong)",
          boxShadow: "0 30px 80px rgba(0,0,0,0.6)",
        }}>
          {!imgError && (
            <img src={imageSrc} alt={c.title} onError={() => setImgError(true)}
              style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", inset: 0, borderRadius: 4 }} />
          )}
          <span className="ph-num">{c.n}</span>
        </div>
      </div>

      {/* Index */}
      <div className="meta" style={{ fontSize: 12 }}>{c.n}</div>

      {/* Title + type tag */}
      <div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 12, flexWrap: "wrap" }}>
          <h3 className="display" style={{ fontSize: 40, margin: 0, lineHeight: 1 }}>
            {c.title.replace(c.italic, "")}
            <span className="display-italic" style={{ color: "var(--gold)" }}>{c.italic}</span>
          </h3>
          <span style={{
            display: "inline-block", padding: "3px 8px",
            background: engagementColor[c.engagementType] || "transparent",
            border: "1px solid var(--rule)", borderRadius: 999,
            fontFamily: "var(--mono)", fontSize: 9, letterSpacing: "0.12em",
            textTransform: "uppercase", color: "var(--ivory-dim)",
          }}>{c.engagementType}</span>
        </div>
        <div className="meta" style={{ marginTop: 10, color: "var(--ivory-dim)" }}>{c.tagline}</div>
      </div>

      {/* Date */}
      <div>
        <div style={{ fontFamily: "var(--mono)", fontSize: 13, letterSpacing: "0.06em" }}>{c.date}</div>
        <div className="meta" style={{ marginTop: 6 }}>{c.day} · {c.time}</div>
      </div>

      {/* Venue */}
      <div>
        <div style={{ fontFamily: "var(--serif)", fontSize: 18 }}>{c.venue}</div>
        <div className="meta" style={{ marginTop: 6 }}>Jakarta · main hall</div>
      </div>

      {/* Status badge */}
      <div>
        <span style={{
          display: "inline-block", padding: "5px 10px",
          background: bs.bg, border: `1px solid ${bs.border}`,
          borderRadius: 999, fontFamily: "var(--mono)",
          fontSize: 9, letterSpacing: "0.12em", textTransform: "uppercase",
          color: bs.color,
        }}>{badge}</span>
      </div>

      {/* CTA */}
      <div className="concert-row-actions" style={{ display: "flex", justifyContent: "flex-end" }}>
        <button
          onClick={onViewProgram}
          className={`btn hoverable ${isUpcoming ? "btn-burgundy" : "btn-ghost"}`}
          style={{ padding: "12px 18px", fontSize: 11 }}
        >
          View Program <span className="arrow">→</span>
        </button>
      </div>
    </div>
  );
}
