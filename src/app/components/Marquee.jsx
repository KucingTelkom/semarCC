export default function Marquee() {
  const items = [
    "Mahler · Symphony No. 5",
    "Debussy · La Mer",
    "Stravinsky · Firebird",
    "Sibelius · Finlandia",
    "Tchaikovsky · 1812",
    "Holst · The Planets",
    "Brahms · Violin Concerto",
    "Sundanese Folk Suite",
    "Beethoven · Eroica",
    "Górecki · Symphony No. 3",
  ];

  return (
    <div className="marquee">
      <div className="marquee-track">
        {[0, 1].map((g) => (
          <span key={g}>
            {items.map((it, i) => (
              <span key={i}>
                <span>{it}</span>
                <span className="star">✦</span>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
