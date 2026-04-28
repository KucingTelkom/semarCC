/* ── Shared UI primitives for admin views ── */
"use client";
import { useEffect, useRef, useState } from "react";

/* ── Status badge ── */
export function Badge({ status }) {
  const map = {
    New:               { bg: "rgba(201,161,76,0.18)",  color: "#c9a14c", border: "rgba(201,161,76,0.35)" },
    "In Review":       { bg: "rgba(31,42,53,0.9)",     color: "#7ab2d4", border: "rgba(122,178,212,0.35)" },
    "In Conversation": { bg: "rgba(44,36,25,0.9)",     color: "#d4a26a", border: "rgba(212,162,106,0.35)" },
    Won:               { bg: "rgba(20,50,25,0.9)",     color: "#6acf7a", border: "rgba(106,207,122,0.35)" },
    Closed:            { bg: "rgba(243,236,223,0.06)", color: "#8a8580", border: "rgba(243,236,223,0.15)" },
    Upcoming:          { bg: "rgba(201,161,76,0.15)",  color: "#c9a14c", border: "rgba(201,161,76,0.3)" },
    Archive:           { bg: "rgba(243,236,223,0.05)", color: "#8a8580", border: "rgba(243,236,223,0.12)" },
    Active:            { bg: "rgba(20,50,25,0.9)",     color: "#6acf7a", border: "rgba(106,207,122,0.3)" },
    "Sold Out":        { bg: "rgba(180,40,40,0.2)",    color: "#e07070", border: "rgba(224,112,112,0.35)" },
    Draft:             { bg: "rgba(243,236,223,0.06)", color: "#8a8580", border: "rgba(243,236,223,0.15)" },
    Cancelled:         { bg: "rgba(180,40,40,0.15)",   color: "#e07070", border: "rgba(224,112,112,0.25)" },
  };
  const s = map[status] || map.New;
  return (
    <span style={{
      display: "inline-block", padding: "3px 10px",
      background: s.bg, border: `1px solid ${s.border}`,
      borderRadius: 999, fontFamily: "var(--mono)", fontSize: 9,
      letterSpacing: "0.1em", textTransform: "uppercase", color: s.color,
      whiteSpace: "nowrap",
    }}>{status}</span>
  );
}

/* ── Button ── */
export function Btn({ children, onClick, variant = "ghost", danger, small, type = "button", disabled }) {
  const [hov, setHov] = useState(false);
  const variants = {
    ghost: {
      default: { background: "transparent", borderColor: "rgba(243,236,223,0.22)", color: "var(--ivory-dim)" },
      hover:   { background: "rgba(243,236,223,0.06)", borderColor: "rgba(243,236,223,0.38)", color: "var(--ivory)" },
    },
    fill: {
      default: { background: "var(--gold)", borderColor: "var(--gold)", color: "var(--ink)" },
      hover:   { background: "#d8b766", borderColor: "#d8b766", color: "var(--ink)" },
    },
    danger: {
      default: { background: "rgba(180,40,40,0.15)", borderColor: "rgba(180,40,40,0.35)", color: "#e07070" },
      hover:   { background: "rgba(180,40,40,0.28)", borderColor: "rgba(224,112,112,0.5)", color: "#f08080" },
    },
  };
  const vKey = danger ? "danger" : variant;
  const v = hov && !disabled ? variants[vKey].hover : variants[vKey].default;
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "inline-flex", alignItems: "center", gap: 6,
        padding: small ? "6px 14px" : "9px 20px",
        border: "1px solid",
        borderRadius: 7, cursor: disabled ? "not-allowed" : "pointer",
        fontFamily: "var(--mono)", fontSize: small ? 9 : 10,
        letterSpacing: "0.08em", textTransform: "uppercase",
        transition: "all 160ms ease", whiteSpace: "nowrap",
        opacity: disabled ? 0.5 : 1,
        ...v,
      }}
    >{children}</button>
  );
}

/* ── Section header ── */
export function SectionHeader({ eyebrow, title, action, sub }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 32 }}>
      <div>
        <div style={{ fontFamily: "var(--mono)", fontSize: 9, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--ivory-dim)", marginBottom: 8 }}>
          {eyebrow}
        </div>
        <div style={{ fontFamily: "var(--serif)", fontSize: 36, color: "var(--ivory)", lineHeight: 1.1 }}>
          {title}
        </div>
        {sub && <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--ivory-dim)", marginTop: 6, letterSpacing: "0.06em" }}>{sub}</div>}
      </div>
      {action}
    </div>
  );
}

/* ── Table ── */
export function Table({ cols, rows, renderRow, emptyMsg = "No items yet." }) {
  const gridCols = cols.map((c) => c.width || "1fr").join(" ");
  return (
    <div style={{ background: "var(--ink-2)", border: "1px solid var(--rule)", borderRadius: 10, overflow: "hidden" }}>
      <div style={{ display: "grid", gridTemplateColumns: gridCols, padding: "12px 24px", borderBottom: "1px solid var(--rule)", background: "rgba(243,236,223,0.025)" }}>
        {cols.map((c) => (
          <div key={c.label || c} style={{ fontFamily: "var(--mono)", fontSize: 9, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(243,236,223,0.4)" }}>
            {c.label || c}
          </div>
        ))}
      </div>
      {rows.length === 0
        ? <div style={{ padding: "52px 24px", textAlign: "center", fontFamily: "var(--mono)", fontSize: 11, color: "rgba(243,236,223,0.3)", letterSpacing: "0.08em" }}>{emptyMsg}</div>
        : rows.map((row, i) => renderRow(row, i, gridCols))}
    </div>
  );
}

/* ── Modal (with Escape key support) ── */
export function Modal({ title, onClose, children, wide }) {
  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <div
      style={{
        position: "fixed", inset: 0, zIndex: 999,
        background: "rgba(8,8,10,0.85)", backdropFilter: "blur(8px)",
        display: "flex", alignItems: "center", justifyContent: "center", padding: 24,
      }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div style={{
        background: "var(--ink-2)", border: "1px solid rgba(243,236,223,0.12)",
        borderRadius: 14, padding: "36px 40px",
        width: "100%", maxWidth: wide ? 740 : 520,
        maxHeight: "92vh", overflowY: "auto",
        boxShadow: "0 48px 140px rgba(0,0,0,0.8), 0 0 0 1px rgba(243,236,223,0.04)",
        animation: "modal-in 200ms cubic-bezier(.2,.7,.2,1)",
      }}>
        <style>{`@keyframes modal-in { from { opacity:0; transform: translateY(12px) scale(0.98); } to { opacity:1; transform: translateY(0) scale(1); } }`}</style>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
          <div style={{ fontFamily: "var(--serif)", fontSize: 24, color: "var(--ivory)" }}>{title}</div>
          <button
            onClick={onClose}
            title="Close (Esc)"
            style={{ background: "transparent", border: "1px solid rgba(243,236,223,0.15)", color: "var(--ivory-dim)", fontSize: 16, cursor: "pointer", lineHeight: 1, width: 32, height: 32, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 160ms ease" }}
            onMouseEnter={e => { e.currentTarget.style.background = "rgba(243,236,223,0.08)"; e.currentTarget.style.color = "var(--ivory)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--ivory-dim)"; }}
          >×</button>
        </div>
        {children}
      </div>
    </div>
  );
}

/* ── Form field wrapper ── */
export function Field({ label, children, hint }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <label style={{ display: "block", fontFamily: "var(--mono)", fontSize: 9, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--ivory-dim)", marginBottom: 8 }}>
        {label}
      </label>
      {children}
      {hint && <div style={{ fontFamily: "var(--mono)", fontSize: 9, color: "rgba(243,236,223,0.35)", marginTop: 6, letterSpacing: "0.06em" }}>{hint}</div>}
    </div>
  );
}

const inputBase = {
  width: "100%",
  background: "rgba(243,236,223,0.04)",
  border: "1px solid rgba(243,236,223,0.18)",
  borderRadius: 7,
  color: "var(--ivory)",
  fontFamily: "var(--sans)",
  fontSize: 14,
  padding: "10px 14px",
  boxSizing: "border-box",
  outline: "none",
  transition: "border-color 160ms ease, background 160ms ease",
};

export const INPUT = inputBase;

export function Input({ value, onChange, placeholder, type = "text", autoFocus }) {
  const ref = useRef(null);
  useEffect(() => { if (autoFocus && ref.current) ref.current.focus(); }, [autoFocus]);
  return (
    <input
      ref={ref}
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      style={inputBase}
      onFocus={e => { e.currentTarget.style.borderColor = "rgba(201,161,76,0.55)"; e.currentTarget.style.background = "rgba(243,236,223,0.06)"; }}
      onBlur={e => { e.currentTarget.style.borderColor = "rgba(243,236,223,0.18)"; e.currentTarget.style.background = "rgba(243,236,223,0.04)"; }}
    />
  );
}

export function Textarea({ value, onChange, placeholder, rows = 3 }) {
  return (
    <textarea
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      rows={rows}
      style={{ ...inputBase, resize: "vertical", lineHeight: 1.6 }}
      onFocus={e => { e.currentTarget.style.borderColor = "rgba(201,161,76,0.55)"; e.currentTarget.style.background = "rgba(243,236,223,0.06)"; }}
      onBlur={e => { e.currentTarget.style.borderColor = "rgba(243,236,223,0.18)"; e.currentTarget.style.background = "rgba(243,236,223,0.04)"; }}
    />
  );
}

export function Select({ value, onChange, children }) {
  return (
    <select
      value={value}
      onChange={onChange}
      style={{ ...inputBase, appearance: "none", backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23c9c2b6' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")`, backgroundRepeat: "no-repeat", backgroundPosition: "right 12px center", paddingRight: 36 }}
      onFocus={e => { e.currentTarget.style.borderColor = "rgba(201,161,76,0.55)"; e.currentTarget.style.background = "rgba(243,236,223,0.06)"; }}
      onBlur={e => { e.currentTarget.style.borderColor = "rgba(243,236,223,0.18)"; e.currentTarget.style.background = "rgba(243,236,223,0.04)"; }}
    >
      {children}
    </select>
  );
}

/* ── Search input ── */
export function SearchInput({ value, onChange, placeholder = "Search…" }) {
  return (
    <div style={{ position: "relative" }}>
      <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "rgba(243,236,223,0.35)", fontSize: 13, pointerEvents: "none" }}>⌕</span>
      <input
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        style={{ ...inputBase, paddingLeft: 34 }}
        onFocus={e => { e.currentTarget.style.borderColor = "rgba(201,161,76,0.55)"; e.currentTarget.style.background = "rgba(243,236,223,0.06)"; }}
        onBlur={e => { e.currentTarget.style.borderColor = "rgba(243,236,223,0.18)"; e.currentTarget.style.background = "rgba(243,236,223,0.04)"; }}
      />
    </div>
  );
}

/* ── Row actions ── */
export function RowActions({ onEdit, onDelete }) {
  return (
    <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
      <Btn small onClick={onEdit}>Edit</Btn>
      <Btn small danger onClick={onDelete}>Delete</Btn>
    </div>
  );
}

/* ── Filter pill row ── */
export function FilterPills({ options, active, onChange, count }) {
  return (
    <div style={{ display: "flex", gap: 8, marginBottom: 28, flexWrap: "wrap", alignItems: "center" }}>
      {options.map((o) => {
        const isActive = active === o;
        return (
          <button
            key={o}
            onClick={() => onChange(o)}
            style={{
              padding: "7px 16px",
              background: isActive ? "var(--ivory)" : "transparent",
              color: isActive ? "var(--ink)" : "var(--ivory-dim)",
              border: `1px solid ${isActive ? "var(--ivory)" : "rgba(243,236,223,0.2)"}`,
              borderRadius: 999,
              fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.08em",
              textTransform: "uppercase", cursor: "pointer",
              transition: "all 180ms ease",
            }}
            onMouseEnter={e => { if (!isActive) { e.currentTarget.style.borderColor = "rgba(243,236,223,0.4)"; e.currentTarget.style.color = "var(--ivory)"; } }}
            onMouseLeave={e => { if (!isActive) { e.currentTarget.style.borderColor = "rgba(243,236,223,0.2)"; e.currentTarget.style.color = "var(--ivory-dim)"; } }}
          >{o}</button>
        );
      })}
      {count !== undefined && (
        <div style={{ marginLeft: "auto", fontFamily: "var(--mono)", fontSize: 10, color: "rgba(243,236,223,0.4)", letterSpacing: "0.06em" }}>
          {count} item{count !== 1 ? "s" : ""}
        </div>
      )}
    </div>
  );
}

/* ── Empty state ── */
export function EmptyState({ icon = "◈", message, action }) {
  return (
    <div style={{ padding: "72px 24px", textAlign: "center" }}>
      <div style={{ fontSize: 32, marginBottom: 16, opacity: 0.3 }}>{icon}</div>
      <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "rgba(243,236,223,0.35)", letterSpacing: "0.1em", marginBottom: action ? 24 : 0 }}>{message}</div>
      {action}
    </div>
  );
}

/* ── Toast notification ── */
export function Toast({ message, type = "success", onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2800);
    return () => clearTimeout(t);
  }, [onDone]);
  const colors = {
    success: { bg: "rgba(20,50,25,0.95)", border: "rgba(106,207,122,0.4)", color: "#6acf7a" },
    error:   { bg: "rgba(80,20,20,0.95)", border: "rgba(224,112,112,0.4)", color: "#e07070" },
    info:    { bg: "rgba(201,161,76,0.15)", border: "rgba(201,161,76,0.4)", color: "var(--gold)" },
  };
  const c = colors[type] || colors.success;
  return (
    <div style={{
      position: "fixed", bottom: 32, right: 32, zIndex: 9999,
      background: c.bg, border: `1px solid ${c.border}`, borderRadius: 10,
      padding: "14px 20px", display: "flex", alignItems: "center", gap: 12,
      fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.08em", color: c.color,
      boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
      animation: "toast-in 240ms cubic-bezier(.2,.7,.2,1)",
    }}>
      <style>{`@keyframes toast-in { from { opacity:0; transform: translateY(12px); } to { opacity:1; transform: translateY(0); } }`}</style>
      <span>{type === "success" ? "✓" : type === "error" ? "✕" : "◈"}</span>
      {message}
    </div>
  );
}

/* ── useToast hook ── */
export function useToast() {
  const [toast, setToast] = useState(null);
  const show = (message, type = "success") => setToast({ message, type });
  const hide = () => setToast(null);
  const ToastEl = toast ? <Toast message={toast.message} type={toast.type} onDone={hide} /> : null;
  return { show, ToastEl };
}

/* ── Confirm delete modal ── */
export function ConfirmDelete({ itemName, onConfirm, onCancel }) {
  return (
    <Modal title="Confirm Deletion" onClose={onCancel}>
      <p style={{ fontFamily: "var(--sans)", fontSize: 14, color: "var(--ivory-dim)", marginBottom: 8, lineHeight: 1.6 }}>
        You are about to permanently delete:
      </p>
      <div style={{ background: "rgba(180,40,40,0.08)", border: "1px solid rgba(180,40,40,0.25)", borderRadius: 7, padding: "12px 16px", fontFamily: "var(--serif)", fontSize: 16, color: "var(--ivory)", marginBottom: 28 }}>
        {itemName}
      </div>
      <p style={{ fontFamily: "var(--mono)", fontSize: 10, color: "rgba(224,112,112,0.7)", letterSpacing: "0.08em", marginBottom: 28 }}>
        This action cannot be undone.
      </p>
      <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
        <Btn onClick={onCancel}>Cancel</Btn>
        <Btn danger onClick={onConfirm}>Delete permanently</Btn>
      </div>
    </Modal>
  );
}
