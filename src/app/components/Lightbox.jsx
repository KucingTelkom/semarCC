"use client";
import { useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, CloseIcon } from "./icons";

export default function Lightbox({ items, current, onClose, onPrev, onNext }) {
  const handleKeyDown = useCallback((e) => {
    if (e.key === "Escape") onClose();
    if (e.key === "ArrowLeft") onPrev();
    if (e.key === "ArrowRight") onNext();
  }, [onClose, onPrev, onNext]);

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [handleKeyDown]);

  const item = items[current];

  return (
    <div className="lightbox-overlay" onClick={onClose}>
      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        <button className="lightbox-close hoverable" onClick={onClose} aria-label="Close lightbox">
          <CloseIcon />
        </button>

        {current > 0 && (
          <button className="lightbox-nav prev hoverable" onClick={onPrev} aria-label="Previous image">
            <ChevronLeft />
          </button>
        )}

        {current < items.length - 1 && (
          <button className="lightbox-nav next hoverable" onClick={onNext} aria-label="Next image">
            <ChevronRight />
          </button>
        )}

        {/* Image or placeholder */}
        <div style={{
          width: "80vw", maxWidth: 1200, aspectRatio: "16/10",
          background: `linear-gradient(160deg, ${item.c} 0%, #0e0e12 100%)`,
          border: "1px solid var(--rule)", borderRadius: 4,
          position: "relative", overflow: "hidden",
        }}>
          <img
            src={item.src}
            alt={item.label}
            onError={(e) => { e.target.style.display = "none"; }}
            style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", inset: 0, zIndex: 1 }}
          />
          <div className="ph" data-label={item.label} style={{
            width: "100%", height: "100%",
            background: `linear-gradient(160deg, ${item.c} 0%, #0e0e12 100%)`,
          }}>
            <span className="ph-num">N° {String(current + 1).padStart(2, "0")} / {items.length}</span>
          </div>
        </div>

        <div className="lightbox-caption">
          {item.label} — {current + 1} of {items.length}
        </div>
      </div>
    </div>
  );
}
