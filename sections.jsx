// Sections — Nav, Marquee, Concerts, Musicians, Manifesto, Timeline, Gallery, Testimonials, Footer
const { useState: useStateS, useEffect: useEffectS, useRef: useRefS } = React;

/* ---------- NAV ---------- */
function Nav() {
  const [scrolled, setScrolled] = useStateS(false);
  useEffectS(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
  ["Programs", "/#programs"],
  ["Musicians", "/#musicians"],
  ["About", "/#about"],
  ["Gallery", "/#gallery"],
  ["Collaborate", "/collaborate"]];


  return (
    <header style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      padding: scrolled ? "14px 0" : "22px 0",
      background: scrolled ? "rgba(11,11,13,0.7)" : "transparent",
      backdropFilter: scrolled ? "blur(14px)" : "none",
      WebkitBackdropFilter: scrolled ? "blur(14px)" : "none",
      borderBottom: scrolled ? "1px solid var(--rule)" : "1px solid transparent",
      transition: "all 320ms ease"
    }}>
      <div className="container-wide" style={{
        display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24
      }}>
        <a href="/" style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Wordmark />
        </a>
        <nav style={{ display: "flex", gap: 6 }} className="nav-links">
          {links.map(([label, href]) =>
          <a key={href} href={href} className="hoverable" style={{
            padding: "10px 14px",
            fontSize: 13,
            letterSpacing: "0.04em",
            color: "var(--ivory)",
            opacity: 0.85,
            position: "relative"
          }}>
              {label}
            </a>
          )}
        </nav>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button className="btn btn-ghost hoverable" style={{ padding: "12px 18px" }}>
            <SearchIcon />
            <span style={{ fontSize: 12 }}>Search</span>
          </button>
          <a href="/collaborate" className="btn btn-burgundy hoverable">
            Begin a Collaboration
            <span className="arrow">→</span>
          </a>
        </div>
      </div>
      <style>{`
        @media (max-width: 1100px) { .nav-links { display: none !important; } }
      `}</style>
    </header>);

}

function Wordmark() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden>
        <circle cx="18" cy="18" r="17" stroke="var(--ivory)" strokeWidth="0.8" />
        {/* inscribed lines = strings */}
        {[6, 10, 14, 18, 22, 26, 30].map((y, i) =>
        <line key={i} x1="6" y1={y} x2="30" y2={y} stroke="var(--ivory)" strokeWidth="0.5" opacity={0.4 + i % 3 * 0.2} />
        )}
        <circle cx="18" cy="18" r="2.4" fill="var(--gold)" />
      </svg>
      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
        <span style={{ fontFamily: "var(--serif)", fontSize: 22, letterSpacing: "0.02em" }}>Semar Chamber & Choir</span>
        <span style={{ fontFamily: "var(--mono)", fontSize: 9, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--ivory-dim)", marginTop: 2 }}>EST. 2023 — YOGYAKARTA</span>
      </div>
    </div>);

}

function SearchIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>);

}

/* ---------- HERO ---------- */
function Hero({ tweaks }) {
  const [time, setTime] = useStateS(new Date());
  useEffectS(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const t = time.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit" });

  return (
    <section id="top" style={{
      position: "relative",
      minHeight: "100vh",
      paddingTop: 110,
      paddingBottom: 80,
      overflow: "hidden"
    }}>
      {/* Animated waveform layer */}
      <div style={{ position: "absolute", inset: 0, opacity: 0.95 }}>
        <HeroWaveform intensity={tweaks.heroIntensity} density={tweaks.heroDensity} />
      </div>

      {/* Vignette */}
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse at 50% 60%, transparent 0%, transparent 40%, rgba(11,11,13,0.7) 100%)",
        pointerEvents: "none"
      }} />

      <div className="container-wide" style={{ position: "relative", zIndex: 2 }}>
        {/* Top eyebrow row */}
        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "center",
          marginTop: 24, marginBottom: 80
        }}>
          <div className="meta">N° 048 · Season XXVIII · 2026</div>
          <div className="meta" style={{ display: "flex", gap: 24 }}>
            <span>YOG 06°12'S 106°49'E</span>
            <span>{t} WIB</span>
          </div>
        </div>

        {/* Title */}
        <div style={{ position: "relative", maxWidth: 1400 }}>
          <div className="eyebrow reveal" style={{ marginBottom: 28 }}>The Orkes Symphony · A living orchestra</div>
          <h1 className="display reveal" style={{
            fontSize: "clamp(64px, 11vw, 200px)",
            margin: 0,
            letterSpacing: "-0.02em"
          }}>
            A score for<br />
            <span className="display-italic" style={{ color: "var(--gold)" }}>the listening</span><br />
            city.
          </h1>

          <div className="reveal" style={{
            display: "flex", flexWrap: "wrap", gap: 24, alignItems: "center",
            marginTop: 56
          }}>
            <a href="/#programs" className="btn btn-burgundy hoverable">
              Explore the Program
              <span className="arrow">→</span>
            </a>
            <a href="/#about" className="btn btn-ghost hoverable">
              Listen to our story
              <span className="arrow">↓</span>
            </a>
            <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 12 }}>
              <span className="tag live"><span className="dot"></span>On stage May 2</span>
            </div>
          </div>
        </div>

        {/* Bottom strip — featured concert */}
        <div className="reveal" style={{
          marginTop: 120,
          display: "grid",
          gridTemplateColumns: "1.4fr 1fr 1fr 0.8fr",
          gap: 24,
          alignItems: "end",
          paddingTop: 28,
          borderTop: "1px solid var(--rule)"
        }}>
          <div>
            <div className="eyebrow" style={{ marginBottom: 12 }}>Featured · 02.05.2026</div>
            <div className="display" style={{ fontSize: 38, lineHeight: 1.05 }}>
              Senandung <span className="display-italic" style={{ color: "var(--gold)" }}>Senja</span>
            </div>
            <div className="meta" style={{ marginTop: 10 }}>Mahler 5 · Debussy · Sundanese folk</div>
          </div>
          <div>
            <div className="eyebrow" style={{ marginBottom: 8 }}>Hall</div>
            <div style={{ fontFamily: "var(--serif)", fontSize: 22 }}>Aula Simfonia Jakarta</div>
            <div className="meta" style={{ marginTop: 6 }}>Kemayoran · 1,200 seats</div>
          </div>
          <div>
            <div className="eyebrow" style={{ marginBottom: 8 }}>Conductor</div>
            <div style={{ fontFamily: "var(--serif)", fontSize: 22 }}>Maestro R. Kusuma</div>
            <div className="meta" style={{ marginTop: 6 }}>Artistic Director · 11 yrs</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div className="eyebrow" style={{ marginBottom: 8 }}>Engagement</div>
            <div style={{ fontFamily: "var(--serif)", fontSize: 28, lineHeight: 1.1, color: "var(--ivory)" }}>
              Concert
            </div>
            <a href="/#programs" className="btn btn-ghost hoverable" style={{ marginTop: 12, padding: "10px 18px", fontSize: 11 }}>
              View Program <span className="arrow">→</span>
            </a>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div style={{
        position: "absolute", left: "50%", bottom: 24, transform: "translateX(-50%)",
        display: "flex", flexDirection: "column", alignItems: "center", gap: 10,
        zIndex: 2
      }}>
        <div className="meta" style={{ writingMode: "vertical-rl", letterSpacing: "0.3em" }}>SCROLL</div>
        <div style={{ width: 1, height: 36, background: "linear-gradient(to bottom, var(--ivory-dim), transparent)" }} />
      </div>
    </section>);

}

/* ---------- MARQUEE ---------- */
function Marquee() {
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
  "Górecki · Symphony No. 3"];

  return (
    <div className="marquee">
      <div className="marquee-track">
        {[0, 1].map((g) =>
        <span key={g}>
            {items.map((it, i) =>
          <React.Fragment key={i}>
                <span>{it}</span>
                <span className="star">✦</span>
              </React.Fragment>
          )}
          </span>
        )}
      </div>
    </div>);

}

/* ---------- PROGRAMS ---------- */
function Programs() {
  const programs = [
  { n: "01", date: "02 MAY 2026", day: "SAT", title: "Senandung Senja", italic: "Senja",
    tagline: "Mahler · Debussy · Sundanese folk",
    venue: "Aula Simfonia Jakarta", time: "19:30 WIB",
    engagementType: "Concert", status: "Upcoming", isSignature: false, color: "#3a2620" },
  { n: "02", date: "14 JUN 2026", day: "SUN", title: "Cahaya Nusantara", italic: "Nusantara",
    tagline: "An evening of Indonesian premieres",
    venue: "Ciputra Artpreneur", time: "20:00 WIB",
    engagementType: "Worship", status: "Upcoming", isSignature: false, color: "#1f2a35" },
  { n: "03", date: "11 JUL 2026", day: "SAT", title: "Beethoven IX", italic: "IX",
    tagline: "Choral · Soloists · Orkes Voices",
    venue: "JCC Plenary Hall", time: "19:00 WIB",
    engagementType: "Corporate", status: "Upcoming", isSignature: true, color: "#2a1f2a" },
  { n: "04", date: "23 AUG 2026", day: "SAT", title: "Stravinsky Suite", italic: "Suite",
    tagline: "Firebird · Petrushka · Rite",
    venue: "Aula Simfonia Jakarta", time: "19:30 WIB",
    engagementType: "Festival", status: "Upcoming", isSignature: false, color: "#2c2419" }];

  const [activeType, setActiveTypeS] = useStateS("All");
  const filtered = activeType === "All" ? programs : programs.filter(p => p.engagementType === activeType);

  return (
    <section id="programs" style={{ padding: "140px 0 120px", borderTop: "1px solid var(--rule)" }}>
      <div className="container-wide">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 24, marginBottom: 64 }}>
          <div>
            <div className="eyebrow reveal" style={{ marginBottom: 24 }}>§ 01 — Program Library</div>
            <h2 className="display reveal" style={{ fontSize: "clamp(48px, 8vw, 120px)", margin: 0 }}>
              Every night<br />
              <span className="display-italic" style={{ color: "var(--gold)" }}>a curated program.</span>
            </h2>
          </div>
          <div className="reveal" style={{ display: "flex", flexDirection: "column", gap: 10, alignItems: "flex-end" }}>
            <div style={{ display: "flex", gap: 8 }}>
              {["All", "Concert", "Corporate", "Worship", "Festival"].map((y) =>
              <button key={y} className="hoverable" onClick={() => setActiveTypeS(y)} style={{
                padding: "8px 14px",
                background: activeType === y ? "var(--ivory)" : "transparent",
                color: activeType === y ? "var(--ink)" : "var(--ivory)",
                border: "1px solid var(--rule-strong)",
                borderRadius: 999, fontSize: 11,
                letterSpacing: "0.08em", fontFamily: "var(--mono)",
                transition: "all 200ms ease",
              }}>{y}</button>
              )}
            </div>
          </div>
        </div>

        <div style={{ display: "grid", gap: 0 }}>
          {filtered.map((c, idx) => <ProgramRow key={c.n} c={c} idx={idx} />)}
        </div>

        <div className="reveal" style={{ marginTop: 64, display: "flex", justifyContent: "center" }}>
          <a href="#" className="btn btn-ghost hoverable">
            Explore the full Program Library · 248 programs
            <span className="arrow">→</span>
          </a>
        </div>
      </div>
    </section>);

}

function ProgramRow({ c, idx }) {
  const [hover, setHover] = useStateS(false);

  const statusStyle = {
    "Upcoming":           { bg: "rgba(201,161,76,0.15)", color: "var(--gold)", border: "rgba(201,161,76,0.4)" },
    "In the Archive":     { bg: "rgba(243,236,223,0.06)", color: "var(--ivory-dim)", border: "var(--rule)" },
    "Signature Program":  { bg: "rgba(107,29,42,0.3)", color: "#d4748a", border: "rgba(107,29,42,0.6)" },
  };
  const engagementColor = {
    "Concert":   "rgba(201,161,76,0.18)",
    "Corporate": "rgba(107,29,42,0.25)",
    "Worship":   "rgba(31,42,53,0.5)",
    "Festival":  "rgba(44,36,25,0.5)",
  };

  const badge = c.isSignature ? "Signature Program" : c.status;
  const bs = statusStyle[badge] || statusStyle["In the Archive"];
  const isUpcoming = c.status === "Upcoming";

  return (
    <div
      className="reveal hoverable"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        position: "relative",
        display: "grid",
        gridTemplateColumns: "60px 1.4fr 200px 220px 1fr 220px",
        gap: 24, padding: "36px 0",
        borderTop: idx === 0 ? "1px solid var(--rule)" : "none",
        borderBottom: "1px solid var(--rule)",
        alignItems: "center",
        transition: "background 320ms ease",
        background: hover ? "rgba(243,236,223,0.02)" : "transparent",
      }}
    >
      {/* hover poster preview */}
      <div style={{
        position: "absolute", right: 250, top: "50%",
        transform: `translateY(-50%) scale(${hover ? 1 : 0.9})`,
        opacity: hover ? 1 : 0,
        width: 260, height: 340,
        pointerEvents: "none",
        transition: "opacity 320ms ease, transform 320ms ease",
        zIndex: 4,
      }}>
        <div className="ph" data-label={`PROGRAM · ${c.title.toUpperCase()}`} style={{
          width: "100%", height: "100%", borderRadius: 4,
          background: `linear-gradient(160deg, ${c.color} 0%, #0e0e12 100%)`,
          border: "1px solid var(--rule-strong)",
          boxShadow: "0 30px 80px rgba(0,0,0,0.6)",
        }}>
          <span className="ph-num">{c.n}</span>
        </div>
      </div>

      <div className="meta" style={{ fontSize: 12 }}>{c.n}</div>
      <div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 10, flexWrap: "wrap" }}>
          <h3 className="display" style={{ fontSize: 40, margin: 0, lineHeight: 1 }}>
            {c.title.replace(c.italic, "")}<span className="display-italic" style={{ color: "var(--gold)" }}>{c.italic}</span>
          </h3>
          <span style={{
            display: "inline-block", padding: "3px 8px",
            background: engagementColor[c.engagementType] || "transparent",
            border: "1px solid var(--rule)", borderRadius: 999,
            fontFamily: "var(--mono)", fontSize: 9, letterSpacing: "0.12em",
            textTransform: "uppercase", color: "var(--ivory-dim)",
          }}>{c.engagementType}</span>
        </div>
        <div className="meta" style={{ marginTop: 10, color: "var(--ivory-dim)" }}>{c.tagline}</div>
      </div>
      <div>
        <div style={{ fontFamily: "var(--mono)", fontSize: 13, letterSpacing: "0.06em" }}>{c.date}</div>
        <div className="meta" style={{ marginTop: 6 }}>{c.day} · {c.time}</div>
      </div>
      <div>
        <div style={{ fontFamily: "var(--serif)", fontSize: 18 }}>{c.venue}</div>
        <div className="meta" style={{ marginTop: 6 }}>Jakarta · main hall</div>
      </div>
      <div>
        <span style={{
          display: "inline-block", padding: "5px 10px",
          background: bs.bg, border: `1px solid ${bs.border}`,
          borderRadius: 999, fontFamily: "var(--mono)",
          fontSize: 9, letterSpacing: "0.12em", textTransform: "uppercase",
          color: bs.color,
        }}>{badge}</span>
      </div>
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        {isUpcoming ? (
          <a href="/collaborate" className="btn btn-burgundy hoverable" style={{ padding: "12px 18px", fontSize: 11 }}>
            Inquire <span className="arrow">→</span>
          </a>
        ) : (
          <button className="btn btn-ghost hoverable" style={{ padding: "12px 18px", fontSize: 11 }}>
            View Program <span className="arrow">→</span>
          </button>
        )}
      </div>
    </div>);

}

/* ---------- MUSICIANS ---------- */
function Musicians() {
  const sections = [
  { name: "Strings", count: 42, color: "#3a2422", role: "STR" },
  { name: "Woodwinds", count: 14, color: "#2a3528", role: "WW" },
  { name: "Brass", count: 12, color: "#3a2e1a", role: "BR" },
  { name: "Percussion", count: 8, color: "#22272f", role: "PER" }];

  const featured = [
  { name: "Anya Dharmawan", role: "Concertmaster · Violin I", section: "Strings", years: "11 yrs", color: "#3a2422" },
  { name: "Bayu Prawira", role: "Principal · Cello", section: "Strings", years: "8 yrs", color: "#2a1f1d" },
  { name: "Citra Halim", role: "Principal · Flute", section: "Woodwinds", years: "6 yrs", color: "#2a3528" },
  { name: "Dimas Anggara", role: "Principal · Trumpet", section: "Brass", years: "9 yrs", color: "#3a2e1a" },
  { name: "Eka Lestari", role: "Principal · Timpani", section: "Percussion", years: "12 yrs", color: "#22272f" },
  { name: "Faisal Ramadhan", role: "Associate · Violin II", section: "Strings", years: "4 yrs", color: "#33201f" }];


  return (
    <section id="musicians" style={{ padding: "140px 0", background: "var(--ink-2)" }}>
      <div className="container-wide">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "end", marginBottom: 80 }}>
          <div>
            <div className="eyebrow reveal" style={{ marginBottom: 24 }}>§ 02 — The Players</div>
            <h2 className="display reveal" style={{ fontSize: "clamp(48px, 8vw, 120px)", margin: 0 }}>
              <span style={{ color: "var(--ivory)" }}>76 hands.</span><br />
              <span className="display-italic" style={{ color: "var(--gold)" }}>One breath.</span>
            </h2>
          </div>
          <div className="reveal" style={{ maxWidth: 480 }}>
            <p style={{ fontFamily: "var(--serif)", fontSize: 22, lineHeight: 1.5, color: "var(--ivory-dim)", margin: 0 }}>
              Each musician is a soloist, a teacher, a listener. Together they form
              the texture you hear from the third row — the warmth of strings, the
              breath of reeds, the patience of percussion.
            </p>
          </div>
        </div>

        {/* Section bars */}
        <div className="reveal" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 1, background: "var(--rule)", border: "1px solid var(--rule)", marginBottom: 64 }}>
          {sections.map((s) =>
          <div key={s.name} className="hoverable" style={{
            padding: "32px 24px",
            background: "var(--ink-2)",
            position: "relative",
            cursor: "none",
            transition: "background 220ms ease"
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = s.color}
          onMouseLeave={(e) => e.currentTarget.style.background = "var(--ink-2)"}>
            
              <div className="meta">{s.role}</div>
              <div className="display" style={{ fontSize: 48, marginTop: 16 }}>{s.count}</div>
              <div style={{ fontFamily: "var(--serif)", fontSize: 22, marginTop: 4 }}>{s.name}</div>
            </div>
          )}
        </div>

        {/* Featured cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }} className="musician-grid">
          {featured.map((m, i) => <MusicianCard key={m.name} m={m} i={i} />)}
        </div>

        <div className="reveal" style={{ marginTop: 56, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <div className="meta">Showing 6 of 76 · grouped by principal chair</div>
          <a href="#" className="btn btn-ghost hoverable">
            Meet every musician
            <span className="arrow">→</span>
          </a>
        </div>
      </div>
      <style>{`
        @media (max-width: 900px) { .musician-grid { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 640px) { .musician-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>);

}

function MusicianCard({ m, i }) {
  const [hover, setHover] = useStateS(false);
  return (
    <div className="reveal hoverable"
    onMouseEnter={() => setHover(true)}
    onMouseLeave={() => setHover(false)}
    style={{ cursor: "none" }}>
      
      <div className="ph" data-label={`PORTRAIT · ${m.name.toUpperCase()}`} style={{
        aspectRatio: "3/4",
        background: `linear-gradient(170deg, ${m.color} 0%, #0e0e12 100%)`,
        border: "1px solid var(--rule)",
        position: "relative",
        overflow: "hidden"
      }}>
        <span className="ph-num">N° {String(i + 1).padStart(2, "0")}</span>
        <div style={{
          position: "absolute", inset: 0,
          background: hover ? "linear-gradient(to top, rgba(11,11,13,0.85), transparent 50%)" : "linear-gradient(to top, rgba(11,11,13,0.55), transparent 60%)",
          transition: "all 320ms ease"
        }} />
        <div style={{
          position: "absolute", left: 20, bottom: 20, right: 20,
          display: "flex", justifyContent: "space-between", alignItems: "flex-end"
        }}>
          <div>
            <div style={{ fontFamily: "var(--serif)", fontSize: 28, lineHeight: 1.05 }}>{m.name}</div>
            <div className="meta" style={{ marginTop: 6 }}>{m.role}</div>
          </div>
          <div style={{
            opacity: hover ? 1 : 0,
            transform: hover ? "translateY(0)" : "translateY(8px)",
            transition: "all 320ms ease"
          }}>
            <span className="tag">{m.years}</span>
          </div>
        </div>
        {/* signature wave */}
        <svg style={{ position: "absolute", left: 20, top: 20, opacity: 0.6 }} width="60" height="14" viewBox="0 0 60 14">
          <path d={`M 0 7 Q 7.5 ${1 + i % 4} 15 7 T 30 7 T 45 7 T 60 7`} stroke="var(--gold)" strokeWidth="1" fill="none" />
        </svg>
      </div>
    </div>);

}

/* ---------- ABOUT / MANIFESTO ---------- */
function Manifesto() {
  return (
    <section id="about" style={{ padding: "160px 0", borderTop: "1px solid var(--rule)" }}>
      <div className="container">
        <div className="eyebrow reveal" style={{ marginBottom: 32 }}>§ 03 — Profile</div>
        <div className="reveal" style={{ display: "grid", gridTemplateColumns: "60px 1fr", gap: 24, alignItems: "start" }}>
          <div className="meta" style={{ writingMode: "vertical-rl", transform: "rotate(180deg)", letterSpacing: "0.3em", marginTop: 8 }}>MANIFESTO 1998</div>
          <div>
            <p className="display" style={{
              fontSize: "clamp(34px, 4.6vw, 64px)",
              lineHeight: 1.18,
              maxWidth: 1100,
              margin: 0,
              fontWeight: 400
            }}>
              We believe an orchestra is a city's <span className="display-italic" style={{ color: "var(--gold)" }}>second heartbeat.</span> A
              place where strangers breathe in time, where centuries of notation
              meet a Tuesday night in May, where a 19-year-old oboist and a
              74-year-old conductor agree, for ninety minutes, on what beauty is.
            </p>
            <div style={{ marginTop: 56, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 32 }} className="stats-grid">
              {[
              ["1998", "Founded · Jakarta"],
              ["248", "Concerts performed"],
              ["76", "Musicians on roster"],
              ["41", "Countries reached"]].
              map(([n, l]) =>
              <div key={l} style={{ borderTop: "1px solid var(--rule-strong)", paddingTop: 20 }}>
                  <div className="display" style={{ fontSize: 56, color: "var(--gold)", lineHeight: 1 }}>{n}</div>
                  <div className="meta" style={{ marginTop: 10 }}>{l}</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 900px) { .stats-grid { grid-template-columns: 1fr 1fr !important; } }
      `}</style>
    </section>);

}

/* ---------- TIMELINE ---------- */
function Timeline() {
  const events = [
  { year: "1998", title: "First downbeat", body: "Founded with 24 musicians at Gedung Kesenian Jakarta. Inaugural program: Mozart 40, Haydn 94." },
  { year: "2003", title: "First international tour", body: "Six-city tour through Singapore, Tokyo, Seoul. First non-Indonesian commission premiered." },
  { year: "2009", title: "Aula Simfonia residency", body: "Began an ongoing partnership with Aula Simfonia Jakarta — now our principal home stage." },
  { year: "2015", title: "Maestro Kusuma named", body: "Rian Kusuma appointed Music Director, succeeding founding conductor M. Tjahjadi." },
  { year: "2020", title: "Lockdown sessions", body: "Released 14 chamber recordings filmed in empty halls. Reached 2.1M listeners worldwide." },
  { year: "2024", title: "Nusantara Premieres", body: "Commissioned new works from twelve Indonesian composers under 40." },
  { year: "2026", title: "Season XXVIII", body: "Fourteen programs · 76 musicians · the largest season in Orkes' history." }];


  return (
    <section style={{ padding: "0 0 160px" }}>
      <div className="container">
        <div className="eyebrow reveal" style={{ marginBottom: 16 }}>Twenty-eight years on the page</div>
        <h2 className="display reveal" style={{ fontSize: "clamp(40px, 6vw, 80px)", margin: "0 0 80px" }}>
          A history, <span className="display-italic" style={{ color: "var(--gold)" }}>movement by movement.</span>
        </h2>

        <div style={{ position: "relative" }}>
          {/* central rule */}
          <div style={{ position: "absolute", left: 120, top: 0, bottom: 0, width: 1, background: "var(--rule)" }} className="timeline-line" />
          {events.map((e, i) =>
          <div key={e.year} className="reveal" style={{
            display: "grid",
            gridTemplateColumns: "120px 32px 1fr",
            gap: 0,
            padding: "32px 0",
            borderBottom: i === events.length - 1 ? "none" : "1px solid var(--rule)"
          }}>
              <div className="display" style={{ fontSize: 36, color: i === events.length - 1 ? "var(--gold)" : "var(--ivory)" }}>{e.year}</div>
              <div style={{ position: "relative", display: "flex", justifyContent: "center" }}>
                <span style={{
                width: 9, height: 9, borderRadius: "50%",
                background: i === events.length - 1 ? "var(--gold)" : "var(--ivory)",
                marginTop: 16,
                boxShadow: i === events.length - 1 ? "0 0 0 6px rgba(201,161,76,0.15)" : "none"
              }} />
              </div>
              <div style={{ paddingLeft: 32 }}>
                <div style={{ fontFamily: "var(--serif)", fontSize: 26, lineHeight: 1.2 }}>{e.title}</div>
                <p style={{ marginTop: 10, color: "var(--ivory-dim)", maxWidth: 640, lineHeight: 1.6, fontSize: 15 }}>{e.body}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

}

/* ---------- GALLERY ---------- */
function Gallery() {
  const items = [
  { w: 6, h: 8, c: "#1f2730", label: "REHEARSAL · 04.2026" },
  { w: 8, h: 5, c: "#3a2422", label: "MAHLER 5 · 02.2026" },
  { w: 5, h: 6, c: "#2a1f2a", label: "BACKSTAGE · 12.2025" },
  { w: 7, h: 5, c: "#2c2419", label: "GALA · 11.2025" },
  { w: 5, h: 7, c: "#1a2a28", label: "OPEN REH · 09.2025" },
  { w: 8, h: 6, c: "#291822", label: "FIREBIRD · 07.2025" }];

  return (
    <section id="gallery" style={{ padding: "140px 0", background: "var(--ink-2)" }}>
      <div className="container-wide">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 24, marginBottom: 56 }}>
          <div>
            <div className="eyebrow reveal" style={{ marginBottom: 24 }}>§ 04 — Galeri</div>
            <h2 className="display reveal" style={{ fontSize: "clamp(48px, 8vw, 100px)", margin: 0 }}>
              From the<br />
              <span className="display-italic" style={{ color: "var(--gold)" }}>third row.</span>
            </h2>
          </div>
          <div className="reveal" style={{ maxWidth: 360 }}>
            <p style={{ color: "var(--ivory-dim)", fontSize: 15, lineHeight: 1.6, margin: 0 }}>
              Photography by Ari Widodo, Tasha Halim, and the Orkes residents.
              All images released under press license — credit required.
            </p>
          </div>
        </div>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(12, 1fr)",
          gridAutoRows: "60px",
          gap: 12
        }}>
          {items.map((it, i) =>
          <div key={i} className="reveal hoverable ph" data-label={it.label} style={{
            gridColumn: `span ${it.w}`,
            gridRow: `span ${it.h}`,
            background: `linear-gradient(160deg, ${it.c} 0%, #0e0e12 100%)`,
            border: "1px solid var(--rule)",
            cursor: "none",
            position: "relative",
            overflow: "hidden"
          }}>
              <span className="ph-num">N° {String(i + 1).padStart(2, "0")} / 248</span>
            </div>
          )}
        </div>
      </div>
    </section>);

}

/* ---------- TESTIMONIALS ---------- */
function Testimonials() {
  const quotes = [
  { q: "Orkes did not perform Mahler — they remembered him out loud.", a: "Tempo Magazine", src: "Senandung Senja review · 2025" },
  { q: "An ensemble that listens to itself before it asks the audience to listen.", a: "Jakarta Post", src: "Season XXVII closing · 2025" },
  { q: "I came in for an hour and stayed for a season.", a: "Annisa P.", src: "Subscriber, three years running" }];

  const [i, setI] = useStateS(0);
  useEffectS(() => {
    const id = setInterval(() => setI((x) => (x + 1) % quotes.length), 6000);
    return () => clearInterval(id);
  }, []);

  return (
    <section style={{ padding: "160px 0", borderTop: "1px solid var(--rule)" }}>
      <div className="container">
        <div className="eyebrow reveal" style={{ marginBottom: 32 }}>§ 05 — On Record</div>
        <div style={{ position: "relative", minHeight: 360 }}>
          {quotes.map((Q, idx) =>
          <div key={idx} style={{
            position: idx === 0 ? "relative" : "absolute",
            inset: idx === 0 ? "auto" : 0,
            opacity: i === idx ? 1 : 0,
            transform: i === idx ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 700ms ease, transform 700ms ease",
            pointerEvents: i === idx ? "auto" : "none"
          }}>
              <div className="display" style={{
              fontSize: "clamp(36px, 5vw, 76px)",
              lineHeight: 1.15,
              maxWidth: 1200,
              position: "relative"
            }}>
                <span style={{ color: "var(--gold)", fontFamily: "var(--serif)", fontStyle: "italic" }}>“</span>
                {Q.q}
                <span style={{ color: "var(--gold)", fontFamily: "var(--serif)", fontStyle: "italic" }}>”</span>
              </div>
              <div style={{ marginTop: 40, display: "flex", gap: 24, alignItems: "center" }}>
                <div className="meta" style={{ minWidth: 80 }}>{String(idx + 1).padStart(2, "0")} / {String(quotes.length).padStart(2, "0")}</div>
                <div>
                  <div style={{ fontFamily: "var(--serif)", fontSize: 22 }}>{Q.a}</div>
                  <div className="meta" style={{ marginTop: 4 }}>{Q.src}</div>
                </div>
              </div>
            </div>
          )}
        </div>
        <div style={{ display: "flex", gap: 8, marginTop: 32 }}>
          {quotes.map((_, idx) =>
          <button key={idx} onClick={() => setI(idx)} className="hoverable" style={{
            width: i === idx ? 36 : 14, height: 2,
            background: i === idx ? "var(--gold)" : "var(--rule-strong)",
            border: "none", padding: 0,
            transition: "all 320ms ease"
          }} />
          )}
        </div>
      </div>
    </section>);

}

/* ---------- NEWSLETTER + FOOTER ---------- */
function Footer() {
  const [email, setEmail] = useStateS("");
  const [submitted, setSubmitted] = useStateS(false);
  return (
    <footer id="contact" style={{ background: "var(--ink)", borderTop: "1px solid var(--rule)" }}>
      <div className="container-wide" style={{ padding: "120px 0 48px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 80, alignItems: "start" }} className="footer-top">
          <div>
            <div className="eyebrow reveal" style={{ marginBottom: 32 }}>§ 06 — Stay in tune</div>
            <h2 className="display reveal" style={{ fontSize: "clamp(48px, 7vw, 96px)", margin: 0, lineHeight: 1 }}>
              The next program<br />
              <span className="display-italic" style={{ color: "var(--gold)" }}>finds you first.</span>
            </h2>
            <form className="reveal" onSubmit={(e) => {e.preventDefault();setSubmitted(true);}} style={{
              marginTop: 56,
              display: "flex",
              gap: 0,
              maxWidth: 640,
              borderBottom: "1px solid var(--ivory)",
              padding: "12px 0",
              alignItems: "center"
            }}>
              <input
                type="email"
                placeholder="your@address.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="hoverable"
                style={{
                  flex: 1,
                  background: "transparent",
                  border: "none",
                  outline: "none",
                  color: "var(--ivory)",
                  fontFamily: "var(--serif)",
                  fontSize: 28,
                  padding: 0,
                  cursor: "none"
                }} />
              
              <button type="submit" className="hoverable" style={{
                background: "transparent", border: "none", color: "var(--gold)",
                fontFamily: "var(--mono)", fontSize: 12, letterSpacing: "0.18em",
                textTransform: "uppercase", padding: "8px 0", cursor: "none"
              }}>
                {submitted ? "✓ Subscribed" : "Subscribe →"}
              </button>
            </form>
            <div className="meta" style={{ marginTop: 16 }}>
              One letter a fortnight. Program announcements, behind-the-scenes notes,
              and partner-only previews. No spam.
            </div>
          </div>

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
              {["IG", "YT", "FB", "SP"].map((s) =>
              <a key={s} href="#" className="hoverable" style={{
                width: 44, height: 44,
                border: "1px solid var(--rule-strong)",
                borderRadius: "50%",
                display: "inline-flex", alignItems: "center", justifyContent: "center",
                fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.1em"
              }}>{s}</a>
              )}
            </div>
          </div>
        </div>

        {/* Big wordmark */}
        <div className="reveal" style={{ marginTop: 120, marginBottom: 48, position: "relative" }}>
          <div className="display" style={{

            lineHeight: 0.85,
            letterSpacing: "-0.04em",
            color: "var(--ivory)",
            opacity: 0.96, fontSize: "200px", height: "178px"
          }}>
            SEMAR<span className="display-italic" style={{ color: "var(--gold)" }}>.</span>
          </div>
          {/* tiny inscribed grid */}
          <div style={{ position: "absolute", right: 0, bottom: 24, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 32 }} className="footer-meta-grid">
            <div>
              <div className="eyebrow" style={{ marginBottom: 12 }}>Explore</div>
              <a href="/#programs"    className="hoverable" style={{ display: "block", padding: "4px 0" }}>Programs</a>
              <a href="/#musicians"   className="hoverable" style={{ display: "block", padding: "4px 0" }}>Musicians</a>
              <a href="/#about"       className="hoverable" style={{ display: "block", padding: "4px 0" }}>About</a>
              <a href="/#gallery"     className="hoverable" style={{ display: "block", padding: "4px 0" }}>Gallery</a>
            </div>
            <div>
              <div className="eyebrow" style={{ marginBottom: 12 }}>Collaborate</div>
              <a href="/collaborate" className="hoverable" style={{ display: "block", padding: "4px 0" }}>Guest Musicians</a>
              <a href="/collaborate" className="hoverable" style={{ display: "block", padding: "4px 0" }}>Corporate Partners</a>
              <a href="/collaborate" className="hoverable" style={{ display: "block", padding: "4px 0" }}>Press &amp; Media</a>
              <a href="/collaborate" className="hoverable" style={{ display: "block", padding: "4px 0" }}>Patron Circle</a>
            </div>
            <div>
              <div className="eyebrow" style={{ marginBottom: 12 }}>Legal</div>
              <a href="#" className="hoverable" style={{ display: "block", padding: "4px 0" }}>Press Kit</a>
              <a href="#" className="hoverable" style={{ display: "block", padding: "4px 0" }}>Terms</a>
              <a href="#" className="hoverable" style={{ display: "block", padding: "4px 0" }}>Privacy</a>
              <a href="#" className="hoverable" style={{ display: "block", padding: "4px 0" }}>Accessibility</a>
            </div>
          </div>
        </div>

        <div className="rule" />
        <div style={{
          padding: "32px 0",
          display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16
        }}>
          <div className="meta">© 2023–2026 Semar Chamber &amp; Choir · Yogyakarta</div>
          <div className="meta" style={{ display: "flex", gap: 24 }}>
            <span>v 4.1 · Season XXVIII</span>
            <span>WCAG 2.1 AA</span>
            <span>EN · ID</span>
            <a href="/admin" style={{ color: "var(--ivory-dim)", textDecoration: "none", opacity: 0.5 }}>Admin ↗</a>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 900px) { .footer-top { grid-template-columns: 1fr !important; gap: 56px !important; } .footer-meta-grid { display: none !important; } }
      `}</style>
    </footer>);

}

Object.assign(window, {
  Nav, Hero, Marquee, Programs, ProgramRow, Musicians, Manifesto, Timeline, Gallery, Testimonials, Footer
});