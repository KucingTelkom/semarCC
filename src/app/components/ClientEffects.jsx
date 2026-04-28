"use client";
import { useEffect } from "react";

export default function ClientEffects() {
  useEffect(() => {
    // --- Custom cursor ---
    if (!window.matchMedia('(max-width: 900px)').matches) {
      const dot = document.getElementById('cursorDot');
      const ring = document.getElementById('cursorRing');
      if (dot && ring) {
        let mx = window.innerWidth / 2, my = window.innerHeight / 2;
        let rx = mx, ry = my;
        const onMove = (e) => {
          mx = e.clientX; my = e.clientY;
          dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
        };
        window.addEventListener('mousemove', onMove);
        function loop() {
          rx += (mx - rx) * 0.18;
          ry += (my - ry) * 0.18;
          ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
          requestAnimationFrame(loop);
        }
        loop();
        const onOver = (e) => {
          if (e.target.closest && e.target.closest('a,button,.hoverable')) ring.classList.add('hover');
        };
        const onOut = (e) => {
          if (e.target.closest && e.target.closest('a,button,.hoverable')) ring.classList.remove('hover');
        };
        document.addEventListener('mouseover', onOver);
        document.addEventListener('mouseout', onOut);
      }
    }

    // --- Scroll reveal observer ---
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -4% 0px' });

    const observeAll = () => {
      document.querySelectorAll('.reveal:not(.is-in)').forEach(el => {
        io.observe(el);
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) {
          el.classList.add('is-in');
          io.unobserve(el);
        }
      });
    };

    const mo = new MutationObserver(() => observeAll());
    mo.observe(document.body, { childList: true, subtree: true });

    observeAll();
    setTimeout(observeAll, 100);
    setTimeout(observeAll, 600);
    setTimeout(observeAll, 1600);

    return () => { mo.disconnect(); io.disconnect(); };
  }, []);

  return null;
}
