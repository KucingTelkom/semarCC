"use client";
import { useState } from "react";

/* ── shared helpers ───────────────────────────────── */
function SectionEyebrow({ children }) {
  return (
    <div style={{
      fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.18em",
      textTransform: "uppercase", color: "var(--ivory-dim)", marginBottom: 24,
    }}>{children}</div>
  );
}

function Input({ label, name, type = "text", placeholder, required, ...rest }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <label style={{ fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--ivory-dim)" }}>
        {label}{required && <span style={{ color: "var(--gold)", marginLeft: 4 }}>*</span>}
      </label>
      <input name={name} type={type} placeholder={placeholder} required={required} {...rest} style={{
        background: "rgba(243,236,223,0.04)", border: "1px solid var(--rule-strong)",
        borderRadius: 4, padding: "14px 16px", color: "var(--ivory)",
        fontFamily: "var(--sans)", fontSize: 14, outline: "none", width: "100%",
        transition: "border-color 200ms ease",
      }}
      onFocus={e => e.target.style.borderColor = "var(--gold)"}
      onBlur={e => e.target.style.borderColor = "rgba(243,236,223,0.28)"}
      />
    </div>
  );
}

function Textarea({ label, name, placeholder, required, rows = 4, ...rest }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <label style={{ fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--ivory-dim)" }}>
        {label}{required && <span style={{ color: "var(--gold)", marginLeft: 4 }}>*</span>}
      </label>
      <textarea name={name} placeholder={placeholder} required={required} rows={rows} {...rest} style={{
        background: "rgba(243,236,223,0.04)", border: "1px solid var(--rule-strong)",
        borderRadius: 4, padding: "14px 16px", color: "var(--ivory)",
        fontFamily: "var(--sans)", fontSize: 14, outline: "none", width: "100%",
        resize: "vertical", transition: "border-color 200ms ease",
      }}
      onFocus={e => e.target.style.borderColor = "var(--gold)"}
      onBlur={e => e.target.style.borderColor = "rgba(243,236,223,0.28)"}
      />
    </div>
  );
}

function Select({ label, name, options, required }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <label style={{ fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--ivory-dim)" }}>
        {label}{required && <span style={{ color: "var(--gold)", marginLeft: 4 }}>*</span>}
      </label>
      <select name={name} required={required} style={{
        background: "var(--ink-2)", border: "1px solid var(--rule-strong)",
        borderRadius: 4, padding: "14px 16px", color: "var(--ivory)",
        fontFamily: "var(--sans)", fontSize: 14, outline: "none", width: "100%",
      }}>
        <option value="">Select…</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}

function SuccessScreen({ track }) {
  return (
    <div style={{ textAlign: "center", padding: "80px 24px" }}>
      <div style={{ fontSize: 48, marginBottom: 24 }}>✦</div>
      <div style={{ fontFamily: "var(--serif)", fontSize: 36, color: "var(--ivory)", marginBottom: 16 }}>
        Submission received.
      </div>
      <p style={{ fontFamily: "var(--sans)", fontSize: 16, color: "var(--ivory-dim)", maxWidth: 480, margin: "0 auto 40px", lineHeight: 1.6 }}>
        {track === "soloist"
          ? "Thank you for your portfolio submission. Our Artistic Director will review it within 14 days and reach out directly."
          : "Thank you for your partnership inquiry. Our team will respond within 3 business days to schedule a discovery call."
        }
      </p>
      <a href="/" style={{
        display: "inline-flex", alignItems: "center", gap: 10,
        padding: "16px 28px", border: "1px solid var(--rule-strong)",
        borderRadius: 999, fontFamily: "var(--sans)", fontSize: 13,
        letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--ivory)",
        textDecoration: "none",
      }}>← Return Home</a>
    </div>
  );
}

/* ── Track A — Soloist ───────────────────────────── */
function SoloistForm() {
  const [submitted, setSubmitted] = useState(false);
  if (submitted) return <SuccessScreen track="soloist" />;
  
  const handleSubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const data = {
      name: fd.get("name") || "",
      email: fd.get("email") || "",
      phone: fd.get("phone") || "",
      instrument: fd.get("instrument") || "",
      repertoire: fd.get("repertoire") || "",
      highlights: fd.get("highlights") || "",
      links: fd.get("links") || "",
      videos: fd.get("videos") || "",
      statement: fd.get("statement") || "",
      window: fd.get("window") || ""
    };
    
    const message = `*New Soloist Inquiry*
Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone}
Instrument: ${data.instrument}
Primary Repertoire: ${data.repertoire}
Preferred Engagement Window: ${data.window}

Highlights: ${data.highlights}

Links: ${data.links}
Videos: ${data.videos}
Statement: ${data.statement}`;
    
    const waUrl = `https://wa.me/6285142070127?text=${encodeURIComponent(message)}`;
    window.open(waUrl, "_blank");
    setSubmitted(true);
  };

  return (
    <div style={{ maxWidth: 800, margin: "0 auto" }}>
      <SectionEyebrow>Track A — Guest Musicians &amp; Soloists</SectionEyebrow>
      <h1 style={{ fontFamily: "var(--serif)", fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 400, margin: "0 0 24px", lineHeight: 1.05 }}>
        Share the stage.<br />
        <span style={{ fontStyle: "italic", color: "var(--gold)" }}>Submit your portfolio.</span>
      </h1>
      <p style={{ fontFamily: "var(--serif)", fontSize: 20, color: "var(--ivory-dim)", lineHeight: 1.6, margin: "0 0 56px", maxWidth: 600 }}>
        We programme with the soloist at the centre. Tell us who you are, what you play,
        and what kind of stage moment you are looking for.
      </p>

      {/* What we're programming */}
      <div style={{ padding: "28px 32px", background: "var(--ink-2)", border: "1px solid var(--rule)", borderRadius: 8, marginBottom: 56 }}>
        <div style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--gold)", marginBottom: 16 }}>
          Currently open for soloist applications
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
          {[
            { title: "Beethoven IX", date: "11 Jul 2026", type: "Choral soloists" },
            { title: "Nusantara Premieres", date: "Sep 2026", type: "Indonesian composers" },
            { title: "Open Commission", date: "TBD", type: "Bespoke work" },
          ].map(p => (
            <div key={p.title} style={{ padding: "16px 20px", background: "rgba(243,236,223,0.04)", border: "1px solid var(--rule)", borderRadius: 6 }}>
              <div style={{ fontFamily: "var(--serif)", fontSize: 18, marginBottom: 6 }}>{p.title}</div>
              <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--ivory-dim)", letterSpacing: "0.08em" }}>{p.date} · {p.type}</div>
            </div>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          <Input label="Full Name" name="name" placeholder="Your full name" required />
          <Input label="Email" name="email" type="email" placeholder="you@example.com" required />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          <Input label="Phone" name="phone" type="tel" placeholder="+62 xxx xxxx xxxx" />
          <Input label="Instrument" name="instrument" placeholder="e.g. Violin, Cello, Voice" required />
        </div>
        <Select label="Primary Repertoire Interest" name="repertoire" required options={["Baroque", "Classical", "Romantic", "20th Century", "Contemporary", "Indonesian Music", "Jazz / Cross-genre"]} />
        <Textarea label="Performance Highlights" name="highlights" placeholder="Briefly describe your most significant recent performances…" required rows={4} />
        <Input label="Website / Social Links" name="links" placeholder="https://" />
        <Textarea label="Video Links (YouTube / Vimeo, max 3)" name="videos" placeholder="Paste one link per line…" rows={3} />
        <Input label="Artist Statement (brief)" name="statement" placeholder="What drives your artistry?" />
        <Select label="Preferred Engagement Window" name="window" required options={["As soon as possible", "2026 Season (May–Dec)", "2027 Season", "Open / Flexible"]} />

        {/* Timeline */}
        <div style={{ padding: "24px 28px", background: "rgba(201,161,76,0.07)", border: "1px solid rgba(201,161,76,0.2)", borderRadius: 8 }}>
          <div style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--gold)", marginBottom: 16 }}>What Happens Next</div>
          <div style={{ display: "flex", gap: 32 }}>
            {["Submission Reviewed ≤14 days", "Artistic Director Conversation", "Program Invitation"].map((s, i) => (
              <div key={i} style={{ flex: 1 }}>
                <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--gold)", marginBottom: 6 }}>0{i + 1}</div>
                <div style={{ fontFamily: "var(--sans)", fontSize: 13, color: "var(--ivory-dim)", lineHeight: 1.5 }}>{s}</div>
              </div>
            ))}
          </div>
        </div>

        <button type="submit" style={{
          alignSelf: "flex-start", padding: "18px 36px",
          background: "var(--burgundy)", border: "none", borderRadius: 999,
          color: "var(--ivory)", fontFamily: "var(--sans)", fontSize: 13,
          fontWeight: 500, letterSpacing: "0.06em", textTransform: "uppercase",
          cursor: "pointer", transition: "background 200ms ease",
        }}
        onMouseEnter={e => e.target.style.background = "#8a2533"}
        onMouseLeave={e => e.target.style.background = "var(--burgundy)"}
        >Submit Portfolio →</button>
      </form>
    </div>
  );
}

/* ── Track B — Partner ───────────────────────────── */
function PartnerForm() {
  const [submitted, setSubmitted] = useState(false);
  if (submitted) return <SuccessScreen track="partner" />;
  
  const handleSubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const data = {
      org: fd.get("org") || "",
      role: fd.get("role") || "",
      email: fd.get("email") || "",
      phone: fd.get("phone") || "",
      eventType: fd.get("eventType") || "",
      date: fd.get("date") || "",
      audience: fd.get("audience") || "",
      budget: fd.get("budget") || "",
      description: fd.get("description") || ""
    };
    
    const message = `*New Partner Inquiry*
Organization: ${data.org}
Role: ${data.role}
Email: ${data.email}
Phone: ${data.phone}

Event Type: ${data.eventType}
Date: ${data.date}
Audience Size: ${data.audience}
Budget Range: ${data.budget}

Description:
${data.description}`;
    
    const waUrl = `https://wa.me/6285142070127?text=${encodeURIComponent(message)}`;
    window.open(waUrl, "_blank");
    setSubmitted(true);
  };

  return (
    <div style={{ maxWidth: 800, margin: "0 auto" }}>
      <SectionEyebrow>Track B — Brands, Embassies &amp; Event Curators</SectionEyebrow>
      <h1 style={{ fontFamily: "var(--serif)", fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 400, margin: "0 0 24px", lineHeight: 1.05 }}>
        Commission a performance.<br />
        <span style={{ fontStyle: "italic", color: "var(--gold)" }}>Build the score around your moment.</span>
      </h1>
      <p style={{ fontFamily: "var(--serif)", fontSize: 20, color: "var(--ivory-dim)", lineHeight: 1.6, margin: "0 0 56px", maxWidth: 600 }}>
        From product launches to state dinners, embassy galas to worship gatherings —
        we build orchestral experiences around what matters to you.
      </p>

      {/* Engagement models */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 56 }}>
        {[
          { icon: "◈", label: "Corporate Gala", desc: "Black-tie performances for launches & dinners" },
          { icon: "♩", label: "Brand Activation", desc: "Live scoring for product & campaign moments" },
          { icon: "✦", label: "Worship Music", desc: "Sacred collaborations & liturgical commissions" },
          { icon: "◎", label: "Wedding & Private", desc: "Bespoke ensembles for intimate occasions" },
          { icon: "⊕", label: "Festival", desc: "Cultural festival headline performances" },
          { icon: "⊞", label: "Embassy & State", desc: "Diplomatic & cultural diplomacy events" },
        ].map(e => (
          <div key={e.label} style={{ padding: "20px", background: "var(--ink-2)", border: "1px solid var(--rule)", borderRadius: 8 }}>
            <div style={{ fontSize: 20, marginBottom: 10 }}>{e.icon}</div>
            <div style={{ fontFamily: "var(--serif)", fontSize: 16, marginBottom: 6 }}>{e.label}</div>
            <div style={{ fontFamily: "var(--sans)", fontSize: 12, color: "var(--ivory-dim)", lineHeight: 1.4 }}>{e.desc}</div>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          <Input label="Company / Organization" name="org" placeholder="Your organization" required />
          <Input label="Your Role / Title" name="role" placeholder="e.g. Head of Marketing" required />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          <Input label="Email" name="email" type="email" placeholder="you@company.com" required />
          <Input label="Phone" name="phone" type="tel" placeholder="+62 xxx xxxx xxxx" />
        </div>
        <Select label="Event Type" name="eventType" required options={["Corporate Gala", "Brand Activation", "Worship / Liturgical", "Wedding / Private", "Festival / Cultural", "Embassy / State Event", "Other"]} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          <Input label="Proposed Event Date" name="date" type="date" />
          <Select label="Expected Audience Size" name="audience" options={["< 50", "50–150", "150–500", "500–1,000", "1,000–2,500", "> 2,500"]} />
        </div>
        <Select label="Indicative Budget Range (optional)" name="budget" options={["< Rp 50 juta", "Rp 50–150 juta", "Rp 150–500 juta", "Rp 500 juta – 1 miliar", "> Rp 1 miliar"]} />
        <Textarea label="Brief Description" name="description" placeholder="Tell us about your event, vision, and what kind of orchestral experience you have in mind…" required rows={5} />

        {/* Timeline */}
        <div style={{ padding: "24px 28px", background: "rgba(201,161,76,0.07)", border: "1px solid rgba(201,161,76,0.2)", borderRadius: 8 }}>
          <div style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--gold)", marginBottom: 16 }}>What Happens Next</div>
          <div style={{ display: "flex", gap: 32 }}>
            {["Inquiry Reviewed ≤3 business days", "Discovery Call Scheduled", "Tailored Proposal Delivered"].map((s, i) => (
              <div key={i} style={{ flex: 1 }}>
                <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--gold)", marginBottom: 6 }}>0{i + 1}</div>
                <div style={{ fontFamily: "var(--sans)", fontSize: 13, color: "var(--ivory-dim)", lineHeight: 1.5 }}>{s}</div>
              </div>
            ))}
          </div>
        </div>

        <button type="submit" style={{
          alignSelf: "flex-start", padding: "18px 36px",
          background: "var(--burgundy)", border: "none", borderRadius: 999,
          color: "var(--ivory)", fontFamily: "var(--sans)", fontSize: 13,
          fontWeight: 500, letterSpacing: "0.06em", textTransform: "uppercase",
          cursor: "pointer", transition: "background 200ms ease",
        }}
        onMouseEnter={e => e.target.style.background = "#8a2533"}
        onMouseLeave={e => e.target.style.background = "var(--burgundy)"}
        >Submit Inquiry →</button>
      </form>
    </div>
  );
}


/* ── Entry / Split-screen ────────────────────────── */
function EntryScreen({ onSelect }) {
  const [hoveredTrack, setHoveredTrack] = useState(null);
  const tracks = [
    { id: "soloist", label: "For Guest Musicians & Soloists", desc: "Share the stage. Submit your portfolio for consideration in our upcoming programs.", bg: "#1f1510", accent: "var(--gold)" },
    { id: "partner", label: "For Brands, Embassies & Event Curators", desc: "Commission a performance. From product launches to state dinners, we build the score around your moment.", bg: "#1a0d12", accent: "#d4748a" },
  ];
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      {/* Split hero */}
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: "85vh" }} className="entry-split">
        {tracks.map(track => (
          <button key={track.id} onClick={() => onSelect(track.id)}
            onMouseEnter={() => setHoveredTrack(track.id)}
            onMouseLeave={() => setHoveredTrack(null)}
            style={{
              background: hoveredTrack === track.id ? track.bg : "var(--ink-2)",
              border: "none", borderRight: track.id === "soloist" ? "1px solid var(--rule)" : "none",
              padding: "80px 64px", textAlign: "left", cursor: "pointer",
              transition: "background 400ms ease", display: "flex", flexDirection: "column",
              justifyContent: "flex-end", position: "relative", overflow: "hidden",
            }}
          >
            {/* Decorative number */}
            <div style={{
              position: "absolute", top: 40, right: 48,
              fontFamily: "var(--serif)", fontSize: 120, lineHeight: 1,
              color: "rgba(243,236,223,0.04)", fontStyle: "italic",
              pointerEvents: "none",
            }}>{track.id === "soloist" ? "A" : "B"}</div>

            <div style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.16em", textTransform: "uppercase", color: track.accent, marginBottom: 20 }}>
              Track {track.id === "soloist" ? "A" : "B"}
            </div>
            <div style={{ fontFamily: "var(--serif)", fontSize: "clamp(28px, 3vw, 44px)", color: "var(--ivory)", lineHeight: 1.1, marginBottom: 20 }}>
              {track.label}
            </div>
            <p style={{ fontFamily: "var(--sans)", fontSize: 15, color: "var(--ivory-dim)", lineHeight: 1.65, margin: "0 0 40px", maxWidth: 360 }}>
              {track.desc}
            </p>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 12,
              padding: "14px 24px", border: `1px solid ${track.accent}`,
              borderRadius: 999, fontFamily: "var(--mono)", fontSize: 11,
              letterSpacing: "0.1em", textTransform: "uppercase", color: track.accent,
              width: "fit-content",
              opacity: hoveredTrack === track.id ? 1 : 0.7,
              transition: "opacity 300ms ease",
            }}>
              Begin here →
            </div>
          </button>
        ))}
      </div>

      <style>{`@media (max-width: 768px) { .entry-split { grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}

/* ── Page shell with back nav ────────────────────── */
function TrackShell({ track, onBack, children }) {
  return (
    <div style={{ minHeight: "100vh", background: "var(--ink)" }}>
      {/* Top bar */}
      <div style={{
        position: "sticky", top: 0, zIndex: 50,
        background: "rgba(11,11,13,0.85)", backdropFilter: "blur(14px)",
        borderBottom: "1px solid var(--rule)", padding: "16px 48px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <a href="/" style={{ fontFamily: "var(--serif)", fontSize: 18, color: "var(--ivory)", textDecoration: "none" }}>
          Semar Chamber &amp; Choir
        </a>
        <button onClick={onBack} style={{
          background: "transparent", border: "1px solid var(--rule-strong)",
          borderRadius: 999, padding: "8px 16px", color: "var(--ivory-dim)",
          fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.1em",
          textTransform: "uppercase", cursor: "pointer",
        }}>← All Tracks</button>
      </div>
      <div style={{ padding: "72px 48px 120px", maxWidth: 1200, margin: "0 auto" }}>
        {children}
      </div>
    </div>
  );
}

/* ── Root page ───────────────────────────────────── */
export default function CollaboratePage() {
  const [track, setTrack] = useState(null);

  if (!track) {
    return (
      <div style={{ background: "var(--ink)", minHeight: "100vh" }}>
        {/* Top nav */}
        <div style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
          padding: "20px 48px", display: "flex", alignItems: "center", justifyContent: "space-between",
          background: "rgba(11,11,13,0.6)", backdropFilter: "blur(14px)",
          borderBottom: "1px solid var(--rule)",
        }}>
          <a href="/" style={{ fontFamily: "var(--serif)", fontSize: 18, color: "var(--ivory)", textDecoration: "none" }}>
            Semar Chamber &amp; Choir
          </a>
          <a href="/" style={{
            fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.1em",
            textTransform: "uppercase", color: "var(--ivory-dim)", textDecoration: "none",
          }}>← Back to Homepage</a>
        </div>

        {/* Heading */}
        <div style={{ paddingTop: 120, paddingBottom: 0, textAlign: "center", padding: "120px 48px 64px" }}>
          <div style={{ fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--ivory-dim)", marginBottom: 20 }}>
            Collaboration Portal
          </div>
          <h1 style={{ fontFamily: "var(--serif)", fontSize: "clamp(40px, 6vw, 80px)", fontWeight: 400, margin: "0 auto 20px", lineHeight: 1.05, maxWidth: 900 }}>
            Choose your path<br />
            <span style={{ fontStyle: "italic", color: "var(--gold)" }}>into the orchestra.</span>
          </h1>
          <p style={{ fontFamily: "var(--sans)", fontSize: 16, color: "var(--ivory-dim)", maxWidth: 520, margin: "0 auto", lineHeight: 1.7 }}>
            Whether you are a guest soloist or a brand curating a moment — we have a dedicated pathway for you.
          </p>
        </div>

        <EntryScreen onSelect={setTrack} />
      </div>
    );
  }

  return (
    <TrackShell track={track} onBack={() => setTrack(null)}>
      {track === "soloist" && <SoloistForm />}
      {track === "partner" && <PartnerForm />}
    </TrackShell>
  );
}
