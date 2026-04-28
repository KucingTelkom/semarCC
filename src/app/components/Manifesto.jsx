export default function Manifesto() {
  return (
    <section id="about" style={{ padding: "160px 0", borderTop: "1px solid var(--rule)" }}>
      <div className="container">
        <div className="eyebrow reveal" style={{ marginBottom: 32 }}>§ 03 — Manifesto</div>
        <div className="reveal" style={{
          display: "grid", gridTemplateColumns: "60px 1fr", gap: 24, alignItems: "start",
        }}>
          <div className="meta" style={{
            writingMode: "vertical-rl", transform: "rotate(180deg)",
            letterSpacing: "0.3em", marginTop: 8,
          }}>MANIFESTO 2023</div>
          <div>
            <p className="display" style={{
              fontSize: "clamp(34px, 4.6vw, 64px)",
              lineHeight: 1.18, maxWidth: 1100, margin: 0, fontWeight: 400,
            }}>
              Melalui Semar, kami percaya bahwa kehidupan dengan berbagai lika-likunya memiliki{" "}
              <span className="display-italic" style={{ color: "var(--gold)" }}>cerita yang menarik</span> untuk diselami.
              Musik pun menjadi cara kami menjangkau sekaligus menceritakan berbagai bentuk kehidupan itu.
            </p>
            <div className="stats-grid" style={{
              marginTop: 56, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 32,
            }}>
              {[
                ["2023", "Founded · Yogyakarta"],
                ["+", "Berbagai lika-liku cerita"],
                ["~", "Harmoni & Kesamaran"],
                ["∞", "Pendengar kami"],
              ].map(([n, l]) => (
                <div key={l} style={{ borderTop: "1px solid var(--rule-strong)", paddingTop: 20 }}>
                  <div className="display" style={{ fontSize: 56, color: "var(--gold)", lineHeight: 1 }}>{n}</div>
                  <div className="meta" style={{ marginTop: 10 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
