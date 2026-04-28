"use client";
import { useState } from "react";
import { Badge, Btn, SectionHeader, Modal, SearchInput, FilterPills, useToast } from "../_ui";
import { initInquiries } from "../_data";

const TRACKS   = ["All", "Soloist", "Partner"];
const STATUSES = ["All", "New", "In Review", "In Conversation", "Won", "Closed"];

function TrackChip({ track }) {
  const colors = { Soloist: "var(--gold)", Partner: "#d4748a" };
  const bgColors = { Soloist: "rgba(201,161,76,0.1)", Partner: "rgba(212,116,138,0.1)" };
  const c = colors[track] || "rgba(243,236,223,0.45)";
  const bg = bgColors[track] || "transparent";
  return (
    <span style={{
      fontFamily: "var(--mono)", fontSize: 9, letterSpacing: "0.1em",
      textTransform: "uppercase", color: c, background: bg,
      border: `1px solid ${c}33`, borderRadius: 999,
      padding: "3px 8px", whiteSpace: "nowrap",
    }}>{track}</span>
  );
}

export default function InquiriesView() {
  const [items, setItems]       = useState(initInquiries);
  const [track, setTrack]       = useState("All");
  const [status, setStatus]     = useState("All");
  const [search, setSearch]     = useState("");
  const [selected, setSelected] = useState(null);
  const { show, ToastEl }       = useToast();

  const visible = items.filter(i =>
    (track === "All" || i.track === track) &&
    (status === "All" || i.status === status) &&
    (!search || i.name.toLowerCase().includes(search.toLowerCase()) || i.subject.toLowerCase().includes(search.toLowerCase()) || i.email.toLowerCase().includes(search.toLowerCase()))
  );

  const changeStatus = (id, newStatus) => {
    setItems(prev => prev.map(i => i.id === id ? { ...i, status: newStatus } : i));
    setSelected(s => s?.id === id ? { ...s, status: newStatus } : s);
    show(`Status updated to "${newStatus}".`);
  };

  const newCount = items.filter(i => i.status === "New").length;

  return (
    <div>
      {ToastEl}
      <SectionHeader
        eyebrow="Collaboration Portal"
        title="Inquiries"
        sub={`${items.length} total · ${newCount} new`}
        action={
          newCount > 0 ? (
            <span style={{ background: "rgba(201,161,76,0.15)", border: "1px solid rgba(201,161,76,0.35)", color: "var(--gold)", borderRadius: 999, padding: "6px 14px", fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.1em" }}>
              {newCount} unread
            </span>
          ) : null
        }
      />

      {/* Filters */}
      <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap", alignItems: "center" }}>
        <FilterPills options={TRACKS} active={track} onChange={setTrack} />
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap", alignItems: "center" }}>
        {STATUSES.map(s => {
          const isActive = status === s;
          const colors = {
            All: "var(--ivory)", New: "var(--gold)", "In Review": "#7ab2d4",
            "In Conversation": "#d4a26a", Won: "#6acf7a", Closed: "rgba(243,236,223,0.4)",
          };
          return (
            <button key={s} onClick={() => setStatus(s)} style={{
              padding: "6px 14px",
              background: isActive ? (s === "All" ? "var(--ivory)" : "rgba(201,161,76,0.1)") : "transparent",
              color: isActive ? (s === "All" ? "var(--ink)" : colors[s]) : "rgba(243,236,223,0.5)",
              border: `1px solid ${isActive ? (s === "All" ? "var(--ivory)" : colors[s] + "55") : "rgba(243,236,223,0.15)"}`,
              borderRadius: 999,
              fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.08em",
              textTransform: "uppercase", cursor: "pointer", transition: "all 180ms ease",
            }}
              onMouseEnter={e => { if (!isActive) e.currentTarget.style.borderColor = "rgba(243,236,223,0.35)"; }}
              onMouseLeave={e => { if (!isActive) e.currentTarget.style.borderColor = "rgba(243,236,223,0.15)"; }}
            >{s}</button>
          );
        })}
        <div style={{ marginLeft: "auto", minWidth: 220 }}>
          <SearchInput value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name or subject…" />
        </div>
      </div>

      <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "rgba(243,236,223,0.4)", letterSpacing: "0.06em", marginBottom: 16 }}>
        {visible.length} result{visible.length !== 1 ? "s" : ""}
      </div>

      {/* Table */}
      <div style={{ background: "var(--ink-2)", border: "1px solid var(--rule)", borderRadius: 10, overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: "88px 1.3fr 1.6fr 100px 100px 120px", padding: "12px 24px", borderBottom: "1px solid var(--rule)", background: "rgba(243,236,223,0.025)" }}>
          {["Ref", "Contact", "Subject", "Track", "Date", "Status"].map(h => (
            <div key={h} style={{ fontFamily: "var(--mono)", fontSize: 9, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(243,236,223,0.4)" }}>{h}</div>
          ))}
        </div>

        {visible.length === 0 && (
          <div style={{ padding: "64px 24px", textAlign: "center" }}>
            <div style={{ fontSize: 24, marginBottom: 12, opacity: 0.25 }}>✉</div>
            <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "rgba(243,236,223,0.35)", letterSpacing: "0.08em" }}>
              {search ? `No inquiries match "${search}"` : "No inquiries match the current filters."}
            </div>
          </div>
        )}

        {visible.map(inq => {
          const isNew = inq.status === "New";
          return (
            <div key={inq.id}
              onClick={() => setSelected(inq)}
              style={{
                display: "grid", gridTemplateColumns: "88px 1.3fr 1.6fr 100px 100px 120px",
                padding: "16px 24px", borderBottom: "1px solid var(--rule)",
                alignItems: "center", cursor: "pointer", transition: "background 150ms ease",
                borderLeft: isNew ? "2px solid rgba(201,161,76,0.5)" : "2px solid transparent",
              }}
              onMouseEnter={e => e.currentTarget.style.background = "rgba(243,236,223,0.03)"}
              onMouseLeave={e => e.currentTarget.style.background = "transparent"}
            >
              <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "rgba(243,236,223,0.4)" }}>{inq.id}</div>
              <div>
                <div style={{ fontFamily: "var(--sans)", fontSize: 13, color: "var(--ivory)", marginBottom: 2, fontWeight: isNew ? 500 : 400 }}>{inq.name}</div>
                <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "rgba(243,236,223,0.4)", marginTop: 1 }}>{inq.email}</div>
              </div>
              <div style={{ fontFamily: "var(--sans)", fontSize: 13, color: "rgba(243,236,223,0.65)", paddingRight: 16, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{inq.subject}</div>
              <TrackChip track={inq.track} />
              <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "rgba(243,236,223,0.4)" }}>{inq.date}</div>
              <Badge status={inq.status} />
            </div>
          );
        })}
      </div>

      {/* Detail panel modal */}
      {selected && (
        <Modal title={`${selected.id} — ${selected.name}`} onClose={() => setSelected(null)} wide>
          {/* Meta grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 40px", marginBottom: 28 }}>
            {[
              ["Email", selected.email],
              ["Track", selected.track],
              ["Subject", selected.subject],
              ["Received", selected.date],
            ].map(([l, v]) => (
              <div key={l} style={{ marginBottom: 20 }}>
                <div style={{ fontFamily: "var(--mono)", fontSize: 9, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(243,236,223,0.4)", marginBottom: 6 }}>{l}</div>
                <div style={{ fontFamily: "var(--sans)", fontSize: 14, color: "var(--ivory)" }}>{v}</div>
              </div>
            ))}
          </div>

          {/* Current status */}
          <div style={{ background: "rgba(243,236,223,0.025)", border: "1px solid var(--rule)", borderRadius: 8, padding: "16px 20px", marginBottom: 24 }}>
            <div style={{ fontFamily: "var(--mono)", fontSize: 9, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(243,236,223,0.4)", marginBottom: 10 }}>Current Status</div>
            <Badge status={selected.status} />
          </div>

          {/* Status updater */}
          <div style={{ marginBottom: 28 }}>
            <div style={{ fontFamily: "var(--mono)", fontSize: 9, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(243,236,223,0.4)", marginBottom: 12 }}>Update Status</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {["New", "In Review", "In Conversation", "Won", "Closed"].map(s => {
                const isActive = selected.status === s;
                return (
                  <button key={s}
                    onClick={() => changeStatus(selected.id, s)}
                    style={{
                      padding: "8px 16px", borderRadius: 999,
                      background: isActive ? "rgba(201,161,76,0.15)" : "transparent",
                      border: isActive ? "1px solid rgba(201,161,76,0.45)" : "1px solid rgba(243,236,223,0.18)",
                      color: isActive ? "var(--gold)" : "rgba(243,236,223,0.55)",
                      fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.08em",
                      textTransform: "uppercase", cursor: "pointer", transition: "all 160ms",
                    }}
                    onMouseEnter={e => { if (!isActive) { e.currentTarget.style.borderColor = "rgba(243,236,223,0.35)"; e.currentTarget.style.color = "var(--ivory)"; } }}
                    onMouseLeave={e => { if (!isActive) { e.currentTarget.style.borderColor = "rgba(243,236,223,0.18)"; e.currentTarget.style.color = "rgba(243,236,223,0.55)"; } }}
                  >{s}</button>
                );
              })}
            </div>
          </div>

          <div style={{ display: "flex", gap: 12, justifyContent: "flex-end", borderTop: "1px solid var(--rule)", paddingTop: 24 }}>
            <Btn onClick={() => setSelected(null)}>Close</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}
