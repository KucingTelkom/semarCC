"use client";
import { useState } from "react";
import { Btn, SectionHeader, Modal, Field, Input, Select, Textarea, SearchInput, ConfirmDelete, useToast } from "../_ui";
import { initMusicians, uid } from "../_data";

const INSTRUMENTS = ["—", "Violin", "Viola", "Cello", "Double Bass", "Piano", "Flute", "Oboe", "Clarinet", "Bassoon", "French Horn", "Trumpet", "Trombone", "Tuba", "Percussion", "Harp", "Guitar"];
const empty = { name: "", role: "", instrument: "—", bio: "" };

export default function MusiciansView() {
  const [items, setItems]     = useState(initMusicians);
  const [modal, setModal]     = useState(null);
  const [confirm, setConfirm] = useState(null);
  const [search, setSearch]   = useState("");
  const { show, ToastEl }     = useToast();

  const visible = !search ? items : items.filter(i =>
    i.name.toLowerCase().includes(search.toLowerCase()) ||
    i.role.toLowerCase().includes(search.toLowerCase()) ||
    i.instrument.toLowerCase().includes(search.toLowerCase())
  );

  const openAdd  = () => setModal({ mode: "add",  data: { ...empty } });
  const openEdit = (m) => setModal({ mode: "edit", data: { ...m } });
  const close    = () => setModal(null);
  const patch    = (k, v) => setModal(m => ({ ...m, data: { ...m.data, [k]: v } }));

  const save = () => {
    if (!modal.data.name.trim()) return;
    if (modal.mode === "add") {
      setItems(p => [{ ...modal.data, id: "M" + uid() }, ...p]);
      show("Musician added to ensemble.");
    } else {
      setItems(p => p.map(i => i.id === modal.data.id ? modal.data : i));
      show("Musician profile updated.");
    }
    close();
  };

  const del = (id) => {
    const item = items.find(i => i.id === id);
    setItems(p => p.filter(i => i.id !== id));
    setConfirm(null);
    show(`"${item?.name}" removed from ensemble.`, "info");
  };

  const confirmItem = confirm ? items.find(i => i.id === confirm) : null;

  return (
    <div>
      {ToastEl}
      <SectionHeader
        eyebrow="Ensemble"
        title="Musicians"
        sub={`${items.length} member${items.length !== 1 ? "s" : ""} in the ensemble`}
        action={<Btn variant="fill" onClick={openAdd}>+ Add Musician</Btn>}
      />

      {/* Search */}
      <div style={{ maxWidth: 300, marginBottom: 28 }}>
        <SearchInput value={search} onChange={e => setSearch(e.target.value)} placeholder="Search musicians…" />
      </div>

      {visible.length === 0 && (
        <div style={{ padding: "64px 0", textAlign: "center" }}>
          <div style={{ fontSize: 32, marginBottom: 12, opacity: 0.25 }}>◎</div>
          <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "rgba(243,236,223,0.35)", letterSpacing: "0.08em" }}>
            {search ? `No musicians match "${search}"` : "No musicians added yet."}
          </div>
        </div>
      )}

      {/* Card grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>
        {visible.map(m => (
          <div key={m.id}
            style={{ background: "var(--ink-2)", border: "1px solid var(--rule)", borderRadius: 12, padding: "24px 24px 20px", transition: "border-color 200ms ease, transform 200ms ease" }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(201,161,76,0.35)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--rule)"; e.currentTarget.style.transform = "translateY(0)"; }}
          >
            {/* Avatar */}
            <div style={{ width: 48, height: 48, borderRadius: "50%", background: "rgba(201,161,76,0.12)", border: "1px solid rgba(201,161,76,0.3)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--serif)", fontSize: 20, color: "var(--gold)", marginBottom: 16, flexShrink: 0 }}>
              {m.name.slice(0, 1)}
            </div>
            <div style={{ fontFamily: "var(--serif)", fontSize: 19, color: "var(--ivory)", marginBottom: 4 }}>{m.name}</div>
            <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "var(--gold)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>{m.role}</div>
            {m.instrument !== "—" && (
              <div style={{ display: "inline-block", padding: "3px 10px", background: "rgba(243,236,223,0.06)", border: "1px solid rgba(243,236,223,0.12)", borderRadius: 999, fontFamily: "var(--mono)", fontSize: 9, color: "rgba(243,236,223,0.5)", letterSpacing: "0.08em", marginBottom: 12 }}>
                {m.instrument}
              </div>
            )}
            <div style={{ fontFamily: "var(--sans)", fontSize: 13, color: "rgba(243,236,223,0.6)", lineHeight: 1.65, marginBottom: 20, minHeight: 40 }}>{m.bio}</div>
            <div style={{ display: "flex", gap: 8, borderTop: "1px solid var(--rule)", paddingTop: 16 }}>
              <Btn small onClick={() => openEdit(m)}>Edit</Btn>
              <Btn small danger onClick={() => setConfirm(m.id)}>Remove</Btn>
            </div>
          </div>
        ))}

        {/* Add card */}
        <button onClick={openAdd}
          style={{ background: "transparent", border: "2px dashed rgba(243,236,223,0.12)", borderRadius: 12, padding: 40, cursor: "pointer", color: "rgba(243,236,223,0.35)", fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", transition: "all 200ms ease", display: "flex", flexDirection: "column", alignItems: "center", gap: 12, minHeight: 200, justifyContent: "center" }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(201,161,76,0.4)"; e.currentTarget.style.color = "var(--gold)"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(243,236,223,0.12)"; e.currentTarget.style.color = "rgba(243,236,223,0.35)"; }}
        >
          <span style={{ fontSize: 32, lineHeight: 1 }}>+</span>
          Add musician
        </button>
      </div>

      {modal && (
        <Modal title={modal.mode === "add" ? "Add Musician" : "Edit Musician"} onClose={close}>
          <Field label="Full Name *">
            <Input value={modal.data.name} onChange={e => patch("name", e.target.value)} placeholder="e.g. Anya Dharmawan" autoFocus />
          </Field>
          <Field label="Role / Position">
            <Input value={modal.data.role} onChange={e => patch("role", e.target.value)} placeholder="e.g. Principal Violin" />
          </Field>
          <Field label="Instrument">
            <Select value={modal.data.instrument} onChange={e => patch("instrument", e.target.value)}>
              {INSTRUMENTS.map(i => <option key={i}>{i}</option>)}
            </Select>
          </Field>
          <Field label="Short Bio">
            <Textarea value={modal.data.bio} onChange={e => patch("bio", e.target.value)} placeholder="Brief background and achievements…" rows={3} />
          </Field>
          <div style={{ display: "flex", gap: 12, justifyContent: "flex-end", borderTop: "1px solid var(--rule)", paddingTop: 24 }}>
            <Btn onClick={close}>Cancel</Btn>
            <Btn variant="fill" onClick={save} disabled={!modal.data.name.trim()}>
              {modal.mode === "add" ? "Add Musician" : "Save Changes"}
            </Btn>
          </div>
        </Modal>
      )}

      {confirm && (
        <ConfirmDelete
          itemName={confirmItem?.name || "this musician"}
          onConfirm={() => del(confirm)}
          onCancel={() => setConfirm(null)}
        />
      )}
    </div>
  );
}
