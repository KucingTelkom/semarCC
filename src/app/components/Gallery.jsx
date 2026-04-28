"use client";
import { useState } from "react";
import Lightbox from "./Lightbox";

import { initGallery } from "../admin/_data";

const puzzlePattern = [
  { w: 6, h: 8 },
  { w: 8, h: 5 },
  { w: 5, h: 6 },
  { w: 7, h: 5 },
  { w: 5, h: 7 },
  { w: 8, h: 6 },
];

export default function Gallery() {
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const items = initGallery.map((item, idx) => {
    const pattern = puzzlePattern[idx % puzzlePattern.length];
    return {
      w: pattern.w,
      h: pattern.h,
      c: item.color,
      label: item.title,
      src: item.src,
      caption: item.caption
    };
  });

  return (
    <section id="gallery" style={{ padding: "140px 0", background: "var(--ink-2)" }}>
      <div className="container-wide">
        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "flex-end",
          flexWrap: "wrap", gap: 24, marginBottom: 56,
        }}>
          <div>
            <div className="eyebrow reveal" style={{ marginBottom: 24 }}>§ 04 — Galeri</div>
            <h2 className="display reveal" style={{ fontSize: "clamp(48px, 8vw, 100px)", margin: 0 }}>
              From the<br />
              <span className="display-italic" style={{ color: "var(--gold)" }}>third row.</span>
            </h2>
          </div>
          <div className="reveal" style={{ maxWidth: 360 }}>
            <p style={{ color: "var(--ivory-dim)", fontSize: 15, lineHeight: 1.6, margin: 0 }}>
              Photography by Ari Widodo, Tasha Halim, and the Semar residents.
              All images released under press license — credit required.
            </p>
          </div>
        </div>
        <div className="gallery-grid" style={{
          display: "grid",
          gridTemplateColumns: "repeat(12, 1fr)",
          gridAutoRows: "60px",
          gridAutoFlow: "dense",
          gap: 12,
        }}>
          {items.map((it, i) => (
            <div key={i}
              className="reveal hoverable ph"
              data-label={it.label}
              onClick={() => setLightboxIdx(i)}
              style={{
                gridColumn: `span ${it.w}`,
                gridRow: `span ${it.h}`,
                background: `linear-gradient(160deg, ${it.c} 0%, #0e0e12 100%)`,
                border: "1px solid var(--rule)",
                cursor: "none", position: "relative", overflow: "hidden",
              }}
            >
              <img
                src={it.src}
                alt={it.label}
                onError={(e) => { e.target.style.display = "none"; }}
              />
              <span className="ph-num">N° {String(i + 1).padStart(2, "0")} / 248</span>
            </div>
          ))}
        </div>
      </div>

      {lightboxIdx !== null && (
        <Lightbox
          items={items}
          current={lightboxIdx}
          onClose={() => setLightboxIdx(null)}
          onPrev={() => setLightboxIdx(Math.max(0, lightboxIdx - 1))}
          onNext={() => setLightboxIdx(Math.min(items.length - 1, lightboxIdx + 1))}
        />
      )}
    </section>
  );
}
