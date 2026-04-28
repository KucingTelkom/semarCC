"use client";
export default function CollaborationBanner() {
  return (
    <section
      id="collaborate"
      style={{
        position: "relative",
        padding: "120px 0",
        background: "var(--burgundy)",
        overflow: "hidden",
        borderTop: "1px solid rgba(107,29,42,0.4)",
      }}
    >
      {/* Decorative waveform lines */}
      <svg
        aria-hidden
        style={{
          position: "absolute", inset: 0, width: "100%", height: "100%",
          opacity: 0.08, pointerEvents: "none",
        }}
        viewBox="0 0 1440 400" preserveAspectRatio="xMidYMid slice"
      >
        {[0, 60, 120, 180, 240, 300].map((offset, i) => (
          <path
            key={i}
            d={`M 0 ${200 + offset} Q 360 ${160 + offset} 720 ${200 + offset} T 1440 ${200 + offset}`}
            stroke="var(--ivory)"
            strokeWidth="1.5"
            fill="none"
          />
        ))}
      </svg>

      <div className="container" style={{ position: "relative", zIndex: 2, textAlign: "center" }}>
        <div className="eyebrow reveal" style={{ marginBottom: 32, color: "rgba(243,236,223,0.65)" }}>
          Collaboration Portal
        </div>
        <h2 className="display reveal" style={{
          fontSize: "clamp(42px, 7vw, 100px)",
          margin: "0 auto 32px",
          lineHeight: 1.0,
          maxWidth: 1100,
          color: "var(--ivory)",
        }}>
          Considering a partnership,<br />
          <span className="display-italic" style={{ color: "rgba(243,236,223,0.75)" }}>
            performance, or commission?
          </span>
        </h2>
        <p className="reveal" style={{
          fontFamily: "var(--sans)", fontSize: 18, lineHeight: 1.65,
          color: "rgba(243,236,223,0.7)", margin: "0 auto 56px",
          maxWidth: 640,
        }}>
          Begin the conversation. Whether you are a guest soloist, a brand manager,
          or a worship institution — we have a pathway for you.
        </p>

        {/* Three track entry points */}
        <div className="reveal collab-tracks" style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 16, marginBottom: 56,
          maxWidth: 900, margin: "0 auto 56px",
        }}>
          {[
            { label: "Guest Musicians & Soloists", desc: "Share the stage", icon: "♩" },
            { label: "Brands & Event Curators", desc: "Commission a performance", icon: "◈" },
            { label: "Press & Media", desc: "Request the press kit", icon: "✦" },
          ].map((track) => (
            <a key={track.label} href="/login?redirect=/collaborate" className="hoverable" style={{
              display: "block", padding: "28px 24px",
              background: "rgba(243,236,223,0.08)",
              border: "1px solid rgba(243,236,223,0.2)",
              borderRadius: 8, textAlign: "left",
              textDecoration: "none", transition: "background 200ms ease",
            }}
            onMouseEnter={e => e.currentTarget.style.background = "rgba(243,236,223,0.14)"}
            onMouseLeave={e => e.currentTarget.style.background = "rgba(243,236,223,0.08)"}
            >
              <div style={{ fontSize: 24, marginBottom: 12, color: "var(--ivory)" }}>{track.icon}</div>
              <div style={{
                fontFamily: "var(--serif)", fontSize: 18, lineHeight: 1.2,
                color: "var(--ivory)", marginBottom: 8,
              }}>{track.label}</div>
              <div style={{
                fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.12em",
                textTransform: "uppercase", color: "rgba(243,236,223,0.55)",
              }}>{track.desc}</div>
            </a>
          ))}
        </div>

        <div className="reveal">
          <a href="/login?redirect=/collaborate" className="btn hoverable" style={{
            background: "var(--ivory)", color: "var(--burgundy)",
            border: "none", fontSize: 14, padding: "20px 36px",
          }}>
            Open the Collaboration Portal <span className="arrow">→</span>
          </a>
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) { .collab-tracks { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
