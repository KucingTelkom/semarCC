"use client";
import { useState } from "react";
import { Btn, SectionHeader, Modal, Field, Input, Textarea, SearchInput, ConfirmDelete, useToast } from "../_ui";
import { initTestimonials, uid } from "../_data";

const empty = { name: "", role: "", quote: "" };

export default function TestimonialsView() {
  const [items, setItems]     = useState(initTestimonials);
  const [modal, setModal]     = useState(null);
  const [confirm, setConfirm] = useState(null);
  const [search, setSearch]   = useState("");
  const { show, ToastEl }     = useToast();

  const visible = !search ? items : items.filter(i =>
    i.name.toLowerCase().includes(search.toLowerCase()) ||
    i.role.toLowerCase().includes(search.toLowerCase()) ||
    i.quote.toLowerCase().includes(search.toLowerCase())
  );

  const openAdd  = () => setModal({ mode: "add",  data: { ...empty } });
  const openEdit = (t) => setModal({ mode: "edit", data: { ...t } });
  const close    = () => setModal(null);
  const patch    = (k, v) => setModal(m => ({ ...m, data: { ...m.data, [k]: v } }));

  const save = () => {
    if (!modal.data.name.trim()) return;
    if (modal.mode === "add") {
      setItems(p => [{ ...modal.data, id: "T" + uid() }, ...p]);
      show("Testimonial added.");
    } else {
      setItems(p => p.map(i => i.id === modal.data.id ? modal.data : i));
      show("Testimonial updated.");
    }
    close();
  };

  const del = (id) => {
    const item = items.find(i => i.id === id);
    setItems(p => p.filter(i => i.id !== id));
    setConfirm(null);
    show(`Testimonial from "${item?.name}" removed.`, "info");
  };

  const confirmItem = confirm ? items.find(i => i.id === confirm) : null;

  return (
    <div>
      {ToastEl}
      <SectionHeader
        eyebrow="Audience"
        title="Testimonials"
        sub={`${items.length} testimonial${items.length !== 1 ? "s" : ""}`}
        action={<Btn variant="fill" onClick={openAdd}>+ Add Testimonial</Btn>}
      />

      {/* Search */}
      <div style={{ maxWidth: 300, marginBottom: 28 }}>
        <SearchInput value={search} onChange={e => setSearch(e.target.value)} placeholder="Search testimonials…" />
      </div>

      {visible.length === 0 && (
        <div style={{ padding: "64px 0", textAlign: "center" }}>
          <div style={{ fontSize: 28, marginBottom: 12, opacity: 0.25 }}>❝</div>
          <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "rgba(243,236,223,0.35)", letterSpacing: "0.08em" }}>
            {search ? `No testimonials match "${search}"` : "No testimonials yet — add one above."}
          </div>
        </div>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {visible.map(t => (
          <div key={t.id}
            style={{
              background: "var(--ink-2)", border: "1px solid var(--rule)", borderRadius: 12,
              padding: "28px 32px", display: "grid", gridTemplateColumns: "1fr auto",
              gap: 24, alignItems: "start", transition: "border-color 200ms, transform 200ms ease",
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(201,161,76,0.28)"; e.currentTarget.style.transform = "translateY(-1px)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--rule)"; e.currentTarget.style.transform = "translateY(0)"; }}
          >
            <div>
              {/* Quote mark decoration */}
              <div style={{ fontFamily: "var(--serif)", fontSize: 36, color: "rgba(201,161,76,0.2)", lineHeight: 1, marginBottom: -4, userSelect: "none" }}>"</div>
              <div style={{ fontFamily: "var(--serif)", fontSize: 17, color: "var(--ivory)", marginBottom: 18, lineHeight: 1.65, fontStyle: "italic" }}>
                {t.quote}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(201,161,76,0.12)", border: "1px solid rgba(201,161,76,0.25)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--serif)", fontSize: 14, color: "var(--gold)", flexShrink: 0 }}>
                  {t.name.slice(0, 1)}
                </div>
                <div>
                  <div style={{ fontFamily: "var(--sans)", fontSize: 14, color: "var(--ivory)", marginBottom: 2 }}>{t.name}</div>
                  <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "rgba(243,236,223,0.45)", letterSpacing: "0.06em" }}>{t.role}</div>
                </div>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, paddingTop: 4 }}>
              <Btn small onClick={() => openEdit(t)}>Edit</Btn>
              <Btn small danger onClick={() => setConfirm(t.id)}>Remove</Btn>
            </div>
          </div>
        ))}

        {/* Add tile */}
        <button onClick={openAdd}
          style={{ background: "transparent", border: "2px dashed rgba(243,236,223,0.12)", borderRadius: 12, padding: "32px 40px", cursor: "pointer", color: "rgba(243,236,223,0.35)", fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", transition: "all 200ms" }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(201,161,76,0.4)"; e.currentTarget.style.color = "var(--gold)"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(243,236,223,0.12)"; e.currentTarget.style.color = "rgba(243,236,223,0.35)"; }}
        >
          + Add testimonial
        </button>
      </div>

      {modal && (
        <Modal title={modal.mode === "add" ? "Add Testimonial" : "Edit Testimonial"} onClose={close}>
          <Field label="Name *">
            <Input value={modal.data.name} onChange={e => patch("name", e.target.value)} placeholder="e.g. Dr. Ananda Wijaya" autoFocus />
          </Field>
          <Field label="Role / Affiliation">
            <Input value={modal.data.role} onChange={e => patch("role", e.target.value)} placeholder="e.g. Corporate Partner — Garuda Brands" />
          </Field>
          <Field label="Quote">
            <Textarea
              value={modal.data.quote}
              onChange={e => patch("quote", e.target.value)}
              placeholder="Their words about the experience…"
              rows={4}
            />
          </Field>
          {modal.data.quote && (
            <div style={{ background: "rgba(201,161,76,0.05)", border: "1px solid rgba(201,161,76,0.15)", borderRadius: 8, padding: "16px 20px", marginBottom: 20 }}>
              <div style={{ fontFamily: "var(--mono)", fontSize: 9, color: "rgba(243,236,223,0.4)", letterSpacing: "0.1em", marginBottom: 8, textTransform: "uppercase" }}>Preview</div>
              <div style={{ fontFamily: "var(--serif)", fontSize: 15, color: "var(--ivory)", fontStyle: "italic", lineHeight: 1.6 }}>"{modal.data.quote}"</div>
              {modal.data.name && <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "rgba(243,236,223,0.5)", marginTop: 8 }}>— {modal.data.name}</div>}
            </div>
          )}
          <div style={{ display: "flex", gap: 12, justifyContent: "flex-end", borderTop: "1px solid var(--rule)", paddingTop: 24 }}>
            <Btn onClick={close}>Cancel</Btn>
            <Btn variant="fill" onClick={save} disabled={!modal.data.name.trim()}>
              {modal.mode === "add" ? "Add Testimonial" : "Save Changes"}
            </Btn>
          </div>
        </Modal>
      )}

      {confirm && (
        <ConfirmDelete
          itemName={confirmItem ? `"${confirmItem.quote?.slice(0, 40)}…" — ${confirmItem.name}` : "this testimonial"}
          onConfirm={() => del(confirm)}
          onCancel={() => setConfirm(null)}
        />
      )}
    </div>
  );
}
