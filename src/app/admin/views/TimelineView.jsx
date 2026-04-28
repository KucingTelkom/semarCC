"use client";
import { useState } from "react";
import { Btn, SectionHeader, Modal, Field, Input, Textarea, SearchInput, ConfirmDelete, useToast } from "../_ui";
import { initTimeline, uid } from "../_data";

const empty = { year: "", event: "", detail: "" };

export default function TimelineView() {
  const [items, setItems]     = useState(initTimeline);
  const [modal, setModal]     = useState(null);
  const [confirm, setConfirm] = useState(null);
  const [search, setSearch]   = useState("");
  const { show, ToastEl }     = useToast();

  const visible = !search ? items : items.filter(i =>
    i.event.toLowerCase().includes(search.toLowerCase()) ||
    i.year.includes(search) ||
    i.detail.toLowerCase().includes(search.toLowerCase())
  );

  const openAdd  = () => setModal({ mode: "add",  data: { ...empty } });
  const openEdit = (t) => setModal({ mode: "edit", data: { ...t } });
  const close    = () => setModal(null);
  const patch    = (k, v) => setModal(m => ({ ...m, data: { ...m.data, [k]: v } }));

  const save = () => {
    if (!modal.data.year.trim() || !modal.data.event.trim()) return;
    if (modal.mode === "add") {
      setItems(p => [...p, { ...modal.data, id: "TL" + uid() }].sort((a, b) => Number(a.year) - Number(b.year)));
      show("Milestone added to timeline.");
    } else {
      setItems(p => p.map(i => i.id === modal.data.id ? modal.data : i).sort((a, b) => Number(a.year) - Number(b.year)));
      show("Milestone updated.");
    }
    close();
  };

  const del = (id) => {
    const item = items.find(i => i.id === id);
    setItems(p => p.filter(i => i.id !== id));
    setConfirm(null);
    show(`"${item?.event}" removed from timeline.`, "info");
  };

  const confirmItem = confirm ? items.find(i => i.id === confirm) : null;

  return (
    <div>
      {ToastEl}
      <SectionHeader
        eyebrow="Orchestra History"
        title="Timeline"
        sub={`${items.length} milestone${items.length !== 1 ? "s" : ""} · Est. ${items[0]?.year || "—"}`}
        action={<Btn variant="fill" onClick={openAdd}>+ Add Milestone</Btn>}
      />

      {/* Search */}
      <div style={{ maxWidth: 300, marginBottom: 36 }}>
        <SearchInput value={search} onChange={e => setSearch(e.target.value)} placeholder="Search milestones…" />
      </div>

      {visible.length === 0 && (
        <div style={{ padding: "64px 0", textAlign: "center" }}>
          <div style={{ fontSize: 28, marginBottom: 12, opacity: 0.25 }}>◷</div>
          <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "rgba(243,236,223,0.35)", letterSpacing: "0.08em" }}>
            {search ? `No milestones match "${search}"` : "No milestones added yet."}
          </div>
        </div>
      )}

      {/* Timeline display */}
      <div style={{ position: "relative", paddingLeft: 36 }}>
        {/* Vertical line */}
        <div style={{ position: "absolute", left: 14, top: 8, bottom: 8, width: 1, background: "linear-gradient(to bottom, var(--gold) 0%, rgba(201,161,76,0.2) 100%)" }} />

        {visible.map((t, i) => (
          <div key={t.id} style={{ position: "relative", marginBottom: i < visible.length - 1 ? 28 : 0 }}>
            {/* Dot */}
            <div style={{
              position: "absolute", left: -28, top: 8,
              width: 12, height: 12, borderRadius: "50%",
              background: "var(--gold)", border: "2px solid var(--ink)",
              boxShadow: "0 0 0 3px rgba(201,161,76,0.2)",
              flexShrink: 0,
            }} />

            <div
              style={{
                background: "var(--ink-2)", border: "1px solid var(--rule)", borderRadius: 12,
                padding: "22px 28px", display: "grid", gridTemplateColumns: "1fr auto",
                gap: 20, alignItems: "start", transition: "border-color 200ms, transform 200ms ease",
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(201,161,76,0.3)"; e.currentTarget.style.transform = "translateX(3px)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--rule)"; e.currentTarget.style.transform = "translateX(0)"; }}
            >
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 10 }}>
                  <span style={{
                    fontFamily: "var(--mono)", fontSize: 13, color: "var(--gold)",
                    letterSpacing: "0.1em", background: "rgba(201,161,76,0.1)",
                    border: "1px solid rgba(201,161,76,0.25)", borderRadius: 6,
                    padding: "3px 10px",
                  }}>{t.year}</span>
                  <span style={{ fontFamily: "var(--serif)", fontSize: 19, color: "var(--ivory)" }}>{t.event}</span>
                </div>
                <div style={{ fontFamily: "var(--sans)", fontSize: 13, color: "rgba(243,236,223,0.6)", lineHeight: 1.65 }}>{t.detail}</div>
              </div>
              <div style={{ display: "flex", gap: 8, paddingTop: 2 }}>
                <Btn small onClick={() => openEdit(t)}>Edit</Btn>
                <Btn small danger onClick={() => setConfirm(t.id)}>Remove</Btn>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add another milestone (inline prompt below timeline) */}
      {visible.length > 0 && (
        <div style={{ marginTop: 28, paddingLeft: 36 }}>
          <button onClick={openAdd}
            style={{ background: "transparent", border: "2px dashed rgba(243,236,223,0.12)", borderRadius: 10, padding: "16px 24px", cursor: "pointer", color: "rgba(243,236,223,0.35)", fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", transition: "all 200ms", width: "100%", textAlign: "left" }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(201,161,76,0.4)"; e.currentTarget.style.color = "var(--gold)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(243,236,223,0.12)"; e.currentTarget.style.color = "rgba(243,236,223,0.35)"; }}
          >
            + Add next milestone
          </button>
        </div>
      )}

      {modal && (
        <Modal title={modal.mode === "add" ? "Add Milestone" : "Edit Milestone"} onClose={close}>
          <div style={{ display: "grid", gridTemplateColumns: "140px 1fr", gap: "0 20px" }}>
            <Field label="Year *">
              <Input value={modal.data.year} onChange={e => patch("year", e.target.value)} placeholder="2019" autoFocus />
            </Field>
            <Field label="Event Name *">
              <Input value={modal.data.event} onChange={e => patch("event", e.target.value)} placeholder="e.g. Founded" />
            </Field>
          </div>
          <Field label="Details">
            <Textarea
              value={modal.data.detail}
              onChange={e => patch("detail", e.target.value)}
              placeholder="Brief description of this milestone…"
              rows={3}
            />
          </Field>
          <div style={{ display: "flex", gap: 12, justifyContent: "flex-end", borderTop: "1px solid var(--rule)", paddingTop: 24 }}>
            <Btn onClick={close}>Cancel</Btn>
            <Btn variant="fill" onClick={save} disabled={!modal.data.year.trim() || !modal.data.event.trim()}>
              {modal.mode === "add" ? "Add Milestone" : "Save Changes"}
            </Btn>
          </div>
        </Modal>
      )}

      {confirm && (
        <ConfirmDelete
          itemName={`${confirmItem?.year} — ${confirmItem?.event}` || "this milestone"}
          onConfirm={() => del(confirm)}
          onCancel={() => setConfirm(null)}
        />
      )}
    </div>
  );
}
