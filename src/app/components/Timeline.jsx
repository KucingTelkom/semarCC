export default function Timeline() {
  const events = [
    { year: "2023", title: "First downbeat", body: "Semar Chamber & Choir dibentuk. Kami memulai perjalanan sebagai grup musik orkestra." },
    { year: "2024", title: "Menjadi Angin Lalu", body: "Kami hadir di tengah masyarakat, membawa cerita dan harmoni yang menenangkan." },
    { year: "2025", title: "Memeluk Keberagaman", body: "Mengakui keberagaman dan perubahan bentuk dunia melalui pertunjukan vokal dan instrumental." },
    { year: "2026", title: "Season Terbaru", body: "Semoga semua cerita kami ke depan selalu mendampingi langkah teman-teman sekalian." },
  ];

  return (
    <section style={{ padding: "0 0 160px" }}>
      <div className="container">
        <div className="eyebrow reveal" style={{ marginBottom: 16 }}>Perjalanan kami</div>
        <h2 className="display reveal" style={{ fontSize: "clamp(40px, 6vw, 80px)", margin: "0 0 80px" }}>
          Cerita yang <span className="display-italic" style={{ color: "var(--gold)" }}>terus berjalan.</span>
        </h2>

        <div style={{ position: "relative" }}>
          {/* central rule */}
          <div className="timeline-line" style={{
            position: "absolute", left: 120, top: 0, bottom: 0,
            width: 1, background: "var(--rule)",
          }} />
          {events.map((e, i) => (
            <div key={e.year} className="reveal" style={{
              display: "grid", gridTemplateColumns: "120px 32px 1fr",
              gap: 0, padding: "32px 0",
              borderBottom: i === events.length - 1 ? "none" : "1px solid var(--rule)",
            }}>
              <div className="display" style={{
                fontSize: 36,
                color: i === events.length - 1 ? "var(--gold)" : "var(--ivory)",
              }}>{e.year}</div>
              <div style={{ position: "relative", display: "flex", justifyContent: "center" }}>
                <span style={{
                  width: 9, height: 9, borderRadius: "50%",
                  background: i === events.length - 1 ? "var(--gold)" : "var(--ivory)",
                  marginTop: 16,
                  boxShadow: i === events.length - 1 ? "0 0 0 6px rgba(201,161,76,0.15)" : "none",
                }} />
              </div>
              <div style={{ paddingLeft: 32 }}>
                <div style={{ fontFamily: "var(--serif)", fontSize: 26, lineHeight: 1.2 }}>{e.title}</div>
                <p style={{
                  marginTop: 10, color: "var(--ivory-dim)",
                  maxWidth: 640, lineHeight: 1.6, fontSize: 15,
                }}>{e.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
