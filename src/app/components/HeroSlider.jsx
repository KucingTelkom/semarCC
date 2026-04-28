"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import HeroWaveform from "./HeroWaveform";

const slides = [
  {
    title: "Senandung", italic: "Senja",
    narrative: "A Symphonic Tribute to the Archipelago",
    tagline: "Mahler · Debussy · Sundanese folk",
    date: "02.05.2026", venue: "Aula Simfonia Jakarta",
    conductor: "Maestro R. Kusuma", conductorMeta: "Artistic Director · 11 yrs",
    seats: "Kemayoran · 1,200 seats",
    engagementType: "Concert",
    image: "/images/hero/hero-1.jpg", color: "#3a2620",
    status: "Upcoming · May 2026",
  },
  {
    title: "Cahaya", italic: "Nusantara",
    narrative: "Sacred Music, Reimagined",
    tagline: "An evening of Indonesian premieres",
    date: "14.06.2026", venue: "Ciputra Artpreneur",
    conductor: "Guest Conductor TBA", conductorMeta: "Guest · Season debut",
    seats: "Kuningan · 800 seats",
    engagementType: "Worship",
    image: "/images/hero/hero-2.jpg", color: "#1f2a35",
    status: "Upcoming · June 2026",
  },
  {
    title: "Beethoven", italic: "IX",
    narrative: "The Sound of Brand Moments",
    tagline: "Choral · Soloists · Semar Voices",
    date: "11.07.2026", venue: "JCC Plenary Hall",
    conductor: "Maestro R. Kusuma", conductorMeta: "With Semar Voices choir",
    seats: "Senayan · 2,500 seats",
    engagementType: "Corporate",
    image: "/images/hero/hero-3.jpg", color: "#2a1f2a",
    status: "Upcoming · July 2026",
  },
];

function SlideBackground({ slide, active }) {
  const [imgError, setImgError] = useState(false);
  return (
    <div className="hero-slide-bg" style={{
      opacity: active ? 1 : 0,
      background: `linear-gradient(160deg, ${slide.color} 0%, #0e0e12 100%)`,
      zIndex: 0,
    }}>
      {!imgError && (
        <img
          src={slide.image}
          alt=""
          onError={() => setImgError(true)}
          style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", inset: 0 }}
        />
      )}
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(to bottom, rgba(11,11,13,0.5) 0%, rgba(11,11,13,0.75) 100%)",
        zIndex: 1,
      }} />
    </div>
  );
}

export default function HeroSlider({ tweaks }) {
  const [current, setCurrent] = useState(0);
  const [time, setTime] = useState(null);
  const timerRef = useRef(null);

  useEffect(() => { setTime(new Date()); }, []);
  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const resetTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => setCurrent(c => (c + 1) % slides.length), 6000);
  }, []);

  useEffect(() => { resetTimer(); return () => clearInterval(timerRef.current); }, [resetTimer]);

  const goTo = (idx) => { setCurrent(idx); resetTimer(); };
  const t = time ? time.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit" }) : "--:--:--";
  const slide = slides[current];

  return (
    <section id="top" style={{
      position: "relative", minHeight: "100vh",
      paddingTop: 110, paddingBottom: 80, overflow: "hidden",
    }}>
      {/* Background slides with crossfade */}
      {slides.map((s, idx) => (
        <SlideBackground key={idx} slide={s} active={current === idx} />
      ))}

      {/* Waveform layer */}
      <div style={{ position: "absolute", inset: 0, opacity: 0.95, zIndex: 1 }}>
        <HeroWaveform intensity={tweaks.heroIntensity} density={tweaks.heroDensity} />
      </div>

      {/* Vignette */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 2,
        background: "radial-gradient(ellipse at 50% 60%, transparent 0%, transparent 40%, rgba(11,11,13,0.7) 100%)",
        pointerEvents: "none",
      }} />

      {/* Content */}
      <div className="container-wide" style={{ position: "relative", zIndex: 3 }}>
        {/* Top eyebrow row */}
        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "center",
          marginTop: 24, marginBottom: 80,
        }}>
          <div className="meta">N° 048 · Season XXVIII · 2026</div>
          <div className="meta" style={{ display: "flex", gap: 24 }}>
            <span>YOG 06°12&#39;S 106°49&#39;E</span>
            <span>{t} WIB</span>
          </div>
        </div>

        {/* Title — animates with slide */}
        <div style={{ position: "relative", maxWidth: 1400 }}>
          <div className="eyebrow reveal" style={{ marginBottom: 28 }}>
            Semar Chamber & Choir · A living orchestra
          </div>
          <h1 className="display reveal" style={{
            fontSize: "clamp(64px, 11vw, 200px)", margin: 0, letterSpacing: "-0.02em",
          }}>
            Cerita dari<br />
            <span className="display-italic" style={{ color: "var(--gold)" }}>angin lalu</span><br />
            untuk semua.
          </h1>

          <div className="reveal" style={{ marginBottom: 12 }}>
            <span className="tag" style={{ color: "var(--gold)", borderColor: "rgba(201,161,76,0.4)", fontSize: 11 }}>
              {slide.narrative}
            </span>
          </div>
          <div className="reveal" style={{
            display: "flex", flexWrap: "wrap", gap: 24, alignItems: "center", marginTop: 48,
          }}>
            <a href="/#programs" className="btn btn-burgundy hoverable">
              Explore the Program <span className="arrow">→</span>
            </a>
            <a href="/login?redirect=/collaborate" className="btn btn-ghost hoverable">
              Begin a Collaboration <span className="arrow">→</span>
            </a>
            <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 12 }}>
              <span className="tag live"><span className="dot" />{slide.status}</span>
            </div>
          </div>
        </div>

        {/* Slide indicator dots */}
        <div style={{ display: "flex", gap: 8, marginTop: 48 }}>
          {slides.map((_, idx) => (
            <button key={idx} onClick={() => goTo(idx)} className="hoverable" aria-label={`Go to slide ${idx + 1}`} style={{
              width: current === idx ? 36 : 14, height: 2,
              background: current === idx ? "var(--gold)" : "var(--rule-strong)",
              border: "none", padding: 0, transition: "all 320ms ease", cursor: "none",
            }} />
          ))}
        </div>

        {/* Bottom strip — featured concert */}
        <div className="reveal hero-bottom-strip" style={{
          marginTop: 80, display: "grid",
          gridTemplateColumns: "1.4fr 1fr 1fr 0.8fr",
          gap: 24, alignItems: "end", paddingTop: 28,
          borderTop: "1px solid var(--rule)",
        }}>
          <div>
            <div className="eyebrow" style={{ marginBottom: 12 }}>Featured · {slide.date}</div>
            <div className="display" style={{ fontSize: 38, lineHeight: 1.05 }}>
              {slide.title.replace(slide.italic, "")}
              <span className="display-italic" style={{ color: "var(--gold)" }}>{slide.italic}</span>
            </div>
            <div className="meta" style={{ marginTop: 10 }}>{slide.tagline}</div>
          </div>
          <div>
            <div className="eyebrow" style={{ marginBottom: 8 }}>Hall</div>
            <div style={{ fontFamily: "var(--serif)", fontSize: 22 }}>{slide.venue}</div>
            <div className="meta" style={{ marginTop: 6 }}>{slide.seats}</div>
          </div>
          <div>
            <div className="eyebrow" style={{ marginBottom: 8 }}>Conductor</div>
            <div style={{ fontFamily: "var(--serif)", fontSize: 22 }}>{slide.conductor}</div>
            <div className="meta" style={{ marginTop: 6 }}>{slide.conductorMeta}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div className="eyebrow" style={{ marginBottom: 8 }}>Engagement</div>
            <div style={{ fontFamily: "var(--serif)", fontSize: 28, lineHeight: 1.1, color: "var(--ivory)" }}>
              {slide.engagementType}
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
        display: "flex", flexDirection: "column", alignItems: "center", gap: 10, zIndex: 3,
      }}>
        <div className="meta" style={{ writingMode: "vertical-rl", letterSpacing: "0.3em" }}>SCROLL</div>
        <div style={{ width: 1, height: 36, background: "linear-gradient(to bottom, var(--ivory-dim), transparent)" }} />
      </div>
    </section>
  );
}
