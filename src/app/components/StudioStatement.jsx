export default function StudioStatement() {
  return (
    <section style={{
      padding: "120px 0",
      borderTop: "1px solid var(--rule)",
      background: "var(--ink-2)",
    }}>
      <div className="container" style={{
        display: "grid",
        gridTemplateColumns: "1fr 1.6fr",
        gap: 80,
        alignItems: "center",
      }}>
        {/* Left — label */}
        <div>
          <div className="eyebrow reveal" style={{ marginBottom: 24 }}>
            Siapa itu Semar?
          </div>
          <div className="display reveal" style={{
            fontSize: "clamp(52px, 7vw, 96px)",
            lineHeight: 0.92,
            letterSpacing: "-0.02em",
          }}>
            Mengapa<br />
            <span className="display-italic" style={{ color: "var(--gold)" }}>Semar</span><br />
            dipilih?
          </div>
        </div>

        {/* Right — copy + CTA */}
        <div>
          <p className="reveal" style={{
            fontFamily: "var(--serif)",
            fontSize: "clamp(20px, 2.2vw, 28px)",
            lineHeight: 1.55,
            color: "var(--ivory-dim)",
            margin: "0 0 40px",
            fontWeight: 400,
          }}>
            Dalam pewayangan, Semar punya karakter yang rumit dideskripsikan. Perannya jelas;
            guru para ksatria, tetapi ketokohannya; samar. Wajahnya tampak murung, tapi sekilas
            terlihat menenangkan. Mungkin semar cuma angin lalu di tengah kisah kepahlawanan.
          </p>
          <p className="reveal" style={{
            fontFamily: "var(--sans)",
            fontSize: 15,
            lineHeight: 1.7,
            color: "var(--ivory-dim)",
            margin: "0 0 48px",
          }}>
            Tapi justru sebagai angin, Semar masuk ke dalam berbagai sendi kehidupan. Ia baik tanpa
            menginjak yang jahat. Ia bahagia tanpa takut suatu hari akan sedih. Sesederhana angin,
            ia ada untuk semua orang.
          </p>
          <div className="reveal" style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <a href="/#about" className="btn btn-ghost hoverable">
              Read Our Story <span className="arrow">↓</span>
            </a>
            <a href="/login?redirect=/collaborate" className="btn btn-burgundy hoverable">
              Begin a Collaboration <span className="arrow">→</span>
            </a>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 900px) {
          .studio-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
