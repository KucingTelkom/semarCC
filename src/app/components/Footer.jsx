"use client";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <footer style={{ background: "var(--ink)", borderTop: "1px solid var(--rule)" }}>
      <div className="container-wide" style={{ padding: "120px 0 48px" }}>
        <div className="footer-top" style={{
          display: "grid", gridTemplateColumns: "1.4fr 1fr",
          gap: 80, alignItems: "start",
        }}>
          {/* Newsletter */}
          <div>
            <div className="eyebrow reveal" style={{ marginBottom: 32 }}>§ 07 — Stay in tune</div>
            <h2 className="display reveal" style={{
              fontSize: "clamp(48px, 7vw, 96px)", margin: 0, lineHeight: 1,
            }}>
              Program announcements<br />
              <span className="display-italic" style={{ color: "var(--gold)" }}>find you first.</span>
            </h2>
            <p className="reveal" style={{
              fontFamily: "var(--sans)", fontSize: 14, color: "var(--ivory-dim)",
              margin: "20px 0 0", maxWidth: 480, lineHeight: 1.6,
            }}>
              Program announcements, behind-the-scenes notes, and partner-only previews.
              One letter a fortnight. No spam.
            </p>
            <form
              className="reveal"
              onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
              style={{
                marginTop: 48, display: "flex", gap: 0, maxWidth: 640,
                borderBottom: "1px solid var(--ivory)",
                padding: "12px 0", alignItems: "center",
              }}
            >
              <input
                type="email" placeholder="your@address.com"
                value={email} onChange={(e) => setEmail(e.target.value)}
                required className="hoverable"
                style={{
                  flex: 1, background: "transparent", border: "none", outline: "none",
                  color: "var(--ivory)", fontFamily: "var(--serif)", fontSize: 28,
                  padding: 0, cursor: "none",
                }}
              />
              <button type="submit" className="hoverable" style={{
                background: "transparent", border: "none", color: "var(--gold)",
                fontFamily: "var(--mono)", fontSize: 12, letterSpacing: "0.18em",
                textTransform: "uppercase", padding: "8px 0", cursor: "none",
              }}>
                {submitted ? "✓ Subscribed" : "Subscribe →"}
              </button>
            </form>
          </div>

          {/* Contact */}
          <div className="reveal">
            <div className="eyebrow" style={{ marginBottom: 24 }}>Get in Touch</div>
            <div style={{ fontFamily: "var(--serif)", fontSize: 24, lineHeight: 1.3 }}>
              Semar Chamber &amp; Choir<br />
              Yogyakarta, Indonesia<br />
              Est. 2023
            </div>
            <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 6 }}>
              <a href="#" className="hoverable" style={{ fontFamily: "var(--mono)", fontSize: 13 }}>+62 274 000 0000</a>
              <a href="#" className="hoverable" style={{ fontFamily: "var(--mono)", fontSize: 13 }}>collaborate@semar.id</a>
              <a href="#" className="hoverable" style={{ fontFamily: "var(--mono)", fontSize: 13 }}>press@semar.id</a>
            </div>
            <div style={{ marginTop: 32, display: "flex", gap: 12 }}>
              {["IG", "YT", "FB", "SP"].map((s) => (
                <a key={s} href="#" className="hoverable" style={{
                  width: 44, height: 44,
                  border: "1px solid var(--rule-strong)", borderRadius: "50%",
                  display: "inline-flex", alignItems: "center", justifyContent: "center",
                  fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.1em",
                }}>{s}</a>
              ))}
            </div>
          </div>
        </div>

        {/* Big wordmark */}
        <div className="reveal" style={{ marginTop: 120, marginBottom: 48, position: "relative" }}>
          <div className="display footer-wordmark" style={{
            lineHeight: 0.85, letterSpacing: "-0.04em",
            color: "var(--ivory)", opacity: 0.96,
            fontSize: "200px", height: "178px",
          }}>
            SEMAR<span className="display-italic" style={{ color: "var(--gold)" }}>.</span>
          </div>
          {/* footer nav grid */}
          <div className="footer-meta-grid" style={{
            position: "absolute", right: 0, bottom: 24,
            display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 32,
          }}>
            <div>
              <div className="eyebrow" style={{ marginBottom: 12 }}>Explore</div>
              <a href="/#programs"  className="hoverable" style={{ display: "block", padding: "4px 0" }}>Program Library</a>
              <a href="/#musicians" className="hoverable" style={{ display: "block", padding: "4px 0" }}>The Player</a>
              <a href="/#about"     className="hoverable" style={{ display: "block", padding: "4px 0" }}>Profile</a>
              <a href="/#gallery"   className="hoverable" style={{ display: "block", padding: "4px 0" }}>Galeri</a>
              <a href="/journal"    className="hoverable" style={{ display: "block", padding: "4px 0" }}>Journal</a>
            </div>
            <div>
              <div className="eyebrow" style={{ marginBottom: 12 }}>Collaborate</div>
              <a href="/login?redirect=/collaborate" className="hoverable" style={{ display: "block", padding: "4px 0" }}>Guest Musicians</a>
              <a href="/login?redirect=/collaborate" className="hoverable" style={{ display: "block", padding: "4px 0" }}>Corporate Partners</a>
              <a href="/login?redirect=/collaborate" className="hoverable" style={{ display: "block", padding: "4px 0" }}>Press &amp; Media</a>
              <a href="/login?redirect=/collaborate" className="hoverable" style={{ display: "block", padding: "4px 0" }}>Patron Circle</a>
            </div>
            <div>
              <div className="eyebrow" style={{ marginBottom: 12 }}>Legal</div>
              <a href="/login?redirect=/collaborate" className="hoverable" style={{ display: "block", padding: "4px 0" }}>Press Kit</a>
              <a href="/terms"         className="hoverable" style={{ display: "block", padding: "4px 0" }}>Terms</a>
              <a href="/privacy"       className="hoverable" style={{ display: "block", padding: "4px 0" }}>Privacy</a>
              <a href="/accessibility" className="hoverable" style={{ display: "block", padding: "4px 0" }}>Accessibility</a>
            </div>
          </div>
        </div>

        <div className="rule" />
        <div style={{
          padding: "32px 0", display: "flex", justifyContent: "space-between",
          alignItems: "center", flexWrap: "wrap", gap: 16,
        }}>
          <div className="meta">© 2023–2026 Semar Chamber &amp; Choir · Yogyakarta</div>
          <div className="meta" style={{ display: "flex", gap: 24 }}>
            <span>v 2.0 · Collaboration Portal</span>
            <span>WCAG 2.1 AA</span>
            <span>EN · ID</span>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 900px) {
          .footer-top { grid-template-columns: 1fr !important; gap: 56px !important; }
          .footer-meta-grid { display: none !important; }
          .footer-wordmark { font-size: 80px !important; height: auto !important; }
        }
      `}</style>
    </footer>
  );
}
