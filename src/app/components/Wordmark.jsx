export default function Wordmark() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <circle cx="18" cy="18" r="17" stroke="var(--ivory)" strokeWidth="0.8" />
        {[6, 10, 14, 18, 22, 26, 30].map((y, i) => (
          <line key={i} x1="6" y1={y} x2="30" y2={y} stroke="var(--ivory)" strokeWidth="0.5" opacity={0.4 + i % 3 * 0.2} />
        ))}
        <circle cx="18" cy="18" r="2.4" fill="var(--gold)" />
      </svg>
      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
        <span style={{ fontFamily: "var(--serif)", fontSize: 22, letterSpacing: "0.02em" }}>Semar Chamber &amp; Choir</span>
        <span style={{ fontFamily: "var(--mono)", fontSize: 9, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--ivory-dim)", marginTop: 2 }}>EST. 2023 — YOGYAKARTA</span>
      </div>
    </div>
  );
}
