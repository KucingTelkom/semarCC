import Nav from "./Nav";
import Footer from "./Footer";

export default function PlaceholderPage({ eyebrow, title, italic, description, cta }) {
  return (
    <>
      <Nav />
      <section style={{ padding: "180px 0 160px", minHeight: "70vh", display: "flex", alignItems: "center" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <div className="eyebrow reveal" style={{ marginBottom: 28 }}>{eyebrow}</div>
          <h1 className="display reveal" style={{ fontSize: "clamp(56px, 9vw, 140px)", margin: "0 0 32px", lineHeight: 0.95 }}>
            {title}
            {italic && <><br /><span className="display-italic" style={{ color: "var(--gold)" }}>{italic}</span></>}
          </h1>
          <p className="reveal" style={{
            fontFamily: "var(--sans)", fontSize: 16, lineHeight: 1.7,
            color: "var(--ivory-dim)", maxWidth: 520, margin: "0 auto 48px",
          }}>
            {description}
          </p>
          <div className="reveal" style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="/" className="btn btn-ghost hoverable">
              Return to Homepage <span className="arrow">→</span>
            </a>
            {cta && (
              <a href={cta.href} className="btn btn-burgundy hoverable">
                {cta.label} <span className="arrow">→</span>
              </a>
            )}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
