"use client";
import { useState } from "react";

export default function MusicianCard({ m, i }) {
  const [hover, setHover] = useState(false);
  const [imgError, setImgError] = useState(false);
  const imageSlug = m.name.toLowerCase().replace(/\s+/g, "-");
  const imageSrc = `/images/musicians/${imageSlug}.jpg`;

  return (
    <div className="reveal hoverable"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{ cursor: "none" }}
    >
      <div className="ph" data-label={`PORTRAIT · ${m.name.toUpperCase()}`} style={{
        aspectRatio: "3/4",
        background: `linear-gradient(170deg, ${m.color} 0%, #0e0e12 100%)`,
        border: "1px solid var(--rule)",
        position: "relative", overflow: "hidden",
      }}>
        {!imgError && (
          <img
            src={imageSrc}
            alt={m.name}
            onError={() => setImgError(true)}
          />
        )}
        <span className="ph-num">N° {String(i + 1).padStart(2, "0")}</span>
        <div style={{
          position: "absolute", inset: 0, zIndex: 2,
          background: hover
            ? "linear-gradient(to top, rgba(11,11,13,0.85), transparent 50%)"
            : "linear-gradient(to top, rgba(11,11,13,0.55), transparent 60%)",
          transition: "all 320ms ease",
        }} />
        <div style={{
          position: "absolute", left: 20, bottom: 20, right: 20, zIndex: 3,
          display: "flex", justifyContent: "space-between", alignItems: "flex-end",
        }}>
          <div>
            <div style={{ fontFamily: "var(--serif)", fontSize: 28, lineHeight: 1.05 }}>{m.name}</div>
            <div className="meta" style={{ marginTop: 6 }}>{m.role}</div>
          </div>
          <div style={{
            opacity: hover ? 1 : 0,
            transform: hover ? "translateY(0)" : "translateY(8px)",
            transition: "all 320ms ease",
          }}>
            <span className="tag">{m.years}</span>
          </div>
        </div>
        {/* signature wave */}
        <svg style={{ position: "absolute", left: 20, top: 20, opacity: 0.6, zIndex: 3 }} width="60" height="14" viewBox="0 0 60 14">
          <path d={`M 0 7 Q 7.5 ${1 + i % 4} 15 7 T 30 7 T 45 7 T 60 7`} stroke="var(--gold)" strokeWidth="1" fill="none" />
        </svg>
      </div>
    </div>
  );
}
