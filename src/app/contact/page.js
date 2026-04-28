"use client";
import { useState } from "react";
import Nav from "../components/Nav";
import Footer from "../components/Footer";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const inputStyle = {
    width: "100%", background: "var(--ink-2)", border: "1px solid var(--rule-strong)",
    borderRadius: 6, padding: "14px 16px", color: "var(--ivory)",
    fontFamily: "var(--sans)", fontSize: 15, outline: "none",
    transition: "border-color 200ms ease",
  };
  const labelStyle = {
    display: "block", fontFamily: "var(--mono)", fontSize: 10,
    letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--ivory-dim)", marginBottom: 10,
  };

  if (submitted) {
    return (
      <>
        <Nav />
        <div style={{ minHeight: "70vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "120px 24px" }}>
          <div style={{ textAlign: "center", maxWidth: 480 }}>
            <div className="eyebrow" style={{ marginBottom: 20 }}>Message received</div>
            <h1 className="display" style={{ fontSize: "clamp(40px, 6vw, 80px)", margin: "0 0 24px" }}>
              Thank you<span className="display-italic" style={{ color: "var(--gold)" }}>.</span>
            </h1>
            <p style={{ fontFamily: "var(--sans)", fontSize: 16, lineHeight: 1.7, color: "var(--ivory-dim)", margin: "0 0 40px" }}>
              We'll be in touch shortly. For collaboration enquiries, the Collaboration Portal offers a faster and more structured pathway.
            </p>
            <a href="/" className="btn btn-ghost hoverable">Return to Homepage <span className="arrow">→</span></a>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Nav />
      <section style={{ padding: "160px 0 140px" }}>
        <div className="container" style={{ maxWidth: 760 }}>
          <div className="eyebrow reveal" style={{ marginBottom: 24 }}>§ Contact</div>
          <h1 className="display reveal" style={{ fontSize: "clamp(48px, 7vw, 100px)", margin: "0 0 56px", lineHeight: 0.95 }}>
            Get in<br />
            <span className="display-italic" style={{ color: "var(--gold)" }}>touch.</span>
          </h1>

          <form
            onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
            style={{ display: "flex", flexDirection: "column", gap: 24 }}
          >
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
              <div>
                <label style={labelStyle}>Full Name</label>
                <input type="text" required value={form.name} onChange={set("name")} placeholder="Your name" className="hoverable" style={inputStyle}
                  onFocus={(e) => e.target.style.borderColor = "var(--gold)"}
                  onBlur={(e) => e.target.style.borderColor = "var(--rule-strong)"} />
              </div>
              <div>
                <label style={labelStyle}>Email Address</label>
                <input type="email" required value={form.email} onChange={set("email")} placeholder="your@address.com" className="hoverable" style={inputStyle}
                  onFocus={(e) => e.target.style.borderColor = "var(--gold)"}
                  onBlur={(e) => e.target.style.borderColor = "var(--rule-strong)"} />
              </div>
            </div>
            <div>
              <label style={labelStyle}>Subject</label>
              <input type="text" required value={form.subject} onChange={set("subject")} placeholder="What is this about?" className="hoverable" style={inputStyle}
                onFocus={(e) => e.target.style.borderColor = "var(--gold)"}
                onBlur={(e) => e.target.style.borderColor = "var(--rule-strong)"} />
            </div>
            <div>
              <label style={labelStyle}>Message</label>
              <textarea required value={form.message} onChange={set("message")} placeholder="Your message…" rows={6} className="hoverable" style={{ ...inputStyle, resize: "vertical" }}
                onFocus={(e) => e.target.style.borderColor = "var(--gold)"}
                onBlur={(e) => e.target.style.borderColor = "var(--rule-strong)"} />
            </div>
            <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
              <button type="submit" className="btn btn-burgundy hoverable">
                Send Message <span className="arrow">→</span>
              </button>
              <p style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--ivory-dim)", margin: 0, letterSpacing: "0.06em" }}>
                For collaborations, use the{" "}
                <a href="/login?redirect=/collaborate" className="hoverable" style={{ color: "var(--gold)" }}>Collaboration Portal</a>
              </p>
            </div>
          </form>
        </div>
      </section>
      <Footer />
      <style>{`@media(max-width:640px){.contact-name-grid{grid-template-columns:1fr!important;}}`}</style>
    </>
  );
}
