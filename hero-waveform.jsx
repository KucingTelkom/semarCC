// HeroWaveform — generative orchestra string visualizer
// Concept: 24 horizontal "strings" stacked vertically, each a sine wave with
// its own frequency/amplitude, breathing softly in idle and reacting to mouse
// proximity by being "plucked" — a transient bulge that travels and decays.
// Color shifts from ivory in the calm to gold under the cursor.

const { useEffect, useRef } = React;

function HeroWaveform({ intensity = 1, palette = "gold", density = 24 }) {
  const canvasRef = useRef(null);
  const stateRef = useRef({
    strings: [],
    mouse: { x: -9999, y: -9999, active: false, lastMove: 0 },
    plucks: [], // {y, t, strength}
    t: 0,
    raf: 0,
    dpr: 1,
    w: 0, h: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const S = stateRef.current;

    function resize() {
      const r = canvas.getBoundingClientRect();
      S.dpr = Math.min(window.devicePixelRatio || 1, 2);
      S.w = r.width;
      S.h = r.height;
      canvas.width = Math.round(S.w * S.dpr);
      canvas.height = Math.round(S.h * S.dpr);
      ctx.setTransform(S.dpr, 0, 0, S.dpr, 0, 0);
      buildStrings();
    }

    function buildStrings() {
      const N = density;
      S.strings = [];
      for (let i = 0; i < N; i++) {
        const u = i / (N - 1); // 0..1
        // Frequencies — broader at edges, denser in middle (orchestral pitch curve)
        const baseFreq = 0.6 + u * 2.4 + Math.sin(i * 0.7) * 0.3;
        S.strings.push({
          y: 0, // computed in draw
          baseAmp: 6 + (1 - Math.abs(u - 0.5) * 2) * 14, // peak at middle
          freq: baseFreq,
          phase: i * 0.42 + Math.random() * Math.PI * 2,
          plucked: 0, // 0..1 transient
          tilt: (i % 7 - 3) * 0.0015,
        });
      }
    }

    function onMove(e) {
      const r = canvas.getBoundingClientRect();
      S.mouse.x = e.clientX - r.left;
      S.mouse.y = e.clientY - r.top;
      S.mouse.active = true;
      S.mouse.lastMove = performance.now();
    }
    function onLeave() {
      S.mouse.active = false;
      S.mouse.x = -9999; S.mouse.y = -9999;
    }

    function pluckAt(y, strength = 1) {
      S.plucks.push({ y, t: 0, strength });
      if (S.plucks.length > 8) S.plucks.shift();
    }

    function onClick(e) {
      const r = canvas.getBoundingClientRect();
      pluckAt(e.clientY - r.top, 1.2);
    }

    function loop() {
      S.t += 0.016 * intensity;
      const w = S.w, h = S.h;
      ctx.clearRect(0, 0, w, h);

      const N = S.strings.length;
      const padTop = h * 0.08;
      const padBot = h * 0.08;
      const usable = h - padTop - padBot;
      const gap = usable / (N - 1);

      // background subtle gradient halo near cursor
      if (S.mouse.active) {
        const g = ctx.createRadialGradient(S.mouse.x, S.mouse.y, 0, S.mouse.x, S.mouse.y, 360);
        g.addColorStop(0, "rgba(201,161,76,0.16)");
        g.addColorStop(1, "rgba(201,161,76,0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }

      // Update plucks
      S.plucks.forEach(p => { p.t += 0.016; });
      S.plucks = S.plucks.filter(p => p.t < 2.4);

      for (let i = 0; i < N; i++) {
        const s = S.strings[i];
        s.y = padTop + i * gap;

        // Mouse proximity → "plucked" amplitude
        let mouseInfluence = 0;
        if (S.mouse.active) {
          const dy = Math.abs(S.mouse.y - s.y);
          mouseInfluence = Math.exp(-dy * dy / (60 * 60));
          // Auto-pluck when cursor crosses strings rapidly
        }

        // Plucks contribution
        let pluckAmp = 0;
        for (const p of S.plucks) {
          const dy = Math.abs(p.y - s.y);
          const spatial = Math.exp(-dy * dy / (90 * 90));
          const env = Math.exp(-p.t * 1.6) * Math.sin(p.t * 14);
          pluckAmp += spatial * env * p.strength * 22;
        }

        // Idle breath
        const breath = 0.4 + 0.6 * (Math.sin(S.t * 0.6 + i * 0.15) * 0.5 + 0.5);
        const amp = (s.baseAmp * breath + mouseInfluence * 30 + Math.abs(pluckAmp)) * intensity;

        // Color: ivory base, blends to gold near cursor / pluck
        const hot = Math.min(1, mouseInfluence + Math.abs(pluckAmp) / 30);
        const r = Math.round(243 + (201 - 243) * hot);
        const gC = Math.round(236 + (161 - 236) * hot);
        const b = Math.round(223 + (76 - 223) * hot);
        const alpha = 0.32 + 0.55 * (1 - Math.abs(i / (N - 1) - 0.5) * 1.6) + hot * 0.4;
        ctx.strokeStyle = `rgba(${r},${gC},${b},${Math.min(0.95, alpha)})`;
        ctx.lineWidth = 0.9 + hot * 1.4;

        ctx.beginPath();
        const segs = 90;
        for (let k = 0; k <= segs; k++) {
          const u = k / segs;
          const x = u * w;
          // Two-octave sine + slight phase offset (string mode)
          const wave =
            Math.sin(u * Math.PI * 2 * s.freq + s.phase + S.t * (0.8 + i * 0.04)) +
            0.4 * Math.sin(u * Math.PI * 4 * s.freq - s.phase * 0.5 + S.t * 1.1);
          // Pluck travels: gaussian moving across the string
          let pluckShape = 0;
          for (const p of S.plucks) {
            const dy = Math.abs(p.y - s.y);
            const spatial = Math.exp(-dy * dy / (90 * 90));
            // travel from left to right during pluck life
            const travel = (p.t / 2.0); // 0..~1
            const dx = u - travel;
            pluckShape += spatial * Math.exp(-(dx * dx) / 0.02) * Math.sin(p.t * 26) * Math.exp(-p.t * 1.2) * p.strength;
          }
          // Endpoint clamp (string fixed at edges)
          const endClamp = Math.sin(u * Math.PI);
          const y = s.y + (wave * amp + pluckShape * 30) * endClamp + s.tilt * (x - w / 2);
          if (k === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Conductor's baton dot — follows cursor
      if (S.mouse.active) {
        ctx.fillStyle = "rgba(201,161,76,0.85)";
        ctx.beginPath();
        ctx.arc(S.mouse.x, S.mouse.y, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "rgba(201,161,76,0.4)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(S.mouse.x, S.mouse.y, 14, 0, Math.PI * 2);
        ctx.stroke();
      }

      S.raf = requestAnimationFrame(loop);
    }

    resize();
    window.addEventListener("resize", resize);
    canvas.addEventListener("mousemove", onMove);
    canvas.addEventListener("mouseleave", onLeave);
    canvas.addEventListener("click", onClick);

    // Auto-pluck every ~5s for ambience
    const auto = setInterval(() => {
      pluckAt(stateRef.current.h * (0.2 + Math.random() * 0.6), 0.6);
    }, 4500);
    // Initial pluck
    setTimeout(() => pluckAt(stateRef.current.h * 0.5, 1.0), 400);

    loop();
    return () => {
      cancelAnimationFrame(S.raf);
      clearInterval(auto);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseleave", onLeave);
      canvas.removeEventListener("click", onClick);
    };
  }, [intensity, density, palette]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        width: "100%",
        height: "100%",
        display: "block",
        position: "absolute",
        inset: 0,
      }}
    />
  );
}

window.HeroWaveform = HeroWaveform;
