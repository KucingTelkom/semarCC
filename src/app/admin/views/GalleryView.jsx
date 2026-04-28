"use client";
import { useState } from "react";
import { Btn, SectionHeader, Modal, Field, Input, Select, FilterPills, SearchInput, ConfirmDelete, useToast } from "../_ui";
import { initGallery, uid } from "../_data";

const CATS   = ["Concert", "Rehearsal", "Backstage", "Documentary"];
const COLORS = [
  { hex: "#2a2420", label: "Warm dark" },
  { hex: "#1f2a35", label: "Cool navy" },
  { hex: "#1c2232", label: "Midnight blue" },
  { hex: "#2a1f2a", label: "Deep plum" },
  { hex: "#2c2419", label: "Amber night" },
  { hex: "#2a2030", label: "Violet dusk" },
  { hex: "#0e0e14", label: "Ink black" },
  { hex: "#3a2620", label: "Burnt sienna" },
];
const empty = { title: "", caption: "", category: "Concert", color: "#2a2420" };

export default function GalleryView() {
  const [items, setItems]     = useState(initGallery);
  const [modal, setModal]     = useState(null);
  const [confirm, setConfirm] = useState(null);
  const [filter, setFilter]   = useState("All");
  const [search, setSearch]   = useState("");
  const { show, ToastEl }     = useToast();

  const visible = items.filter(i => {
    const matchCat = filter === "All" || i.category === filter;
    const matchSearch = !search || i.title.toLowerCase().includes(search.toLowerCase()) || i.caption.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const openAdd  = () => setModal({ mode: "add",  data: { ...empty } });
  const openEdit = (g) => setModal({ mode: "edit", data: { ...g } });
  const close    = () => setModal(null);
  const patch    = (k, v) => setModal(m => ({ ...m, data: { ...m.data, [k]: v } }));

  const save = () => {
    if (!modal.data.title.trim()) return;
    if (modal.mode === "add") {
      setItems(p => [{ ...modal.data, id: "G" + uid() }, ...p]);
      show("Photo added to gallery.");
    } else {
      setItems(p => p.map(i => i.id === modal.data.id ? modal.data : i));
      show("Gallery item updated.");
    }
    close();
  };

  const del = (id) => {
    const item = items.find(i => i.id === id);
    setItems(p => p.filter(i => i.id !== id));
    setConfirm(null);
    show(`"${item?.title}" removed from gallery.`, "info");
  };

  const confirmItem = confirm ? items.find(i => i.id === confirm) : null;

  return (
    <div>
      {ToastEl}
      <SectionHeader
        eyebrow="Visual Archive"
        title="Gallery"
        sub={`${items.length} item${items.length !== 1 ? "s" : ""} across ${CATS.length} categories`}
        action={<Btn variant="fill" onClick={openAdd}>+ Add Photo</Btn>}
      />

      {/* Filters + search */}
      <div style={{ display: "flex", gap: 12, marginBottom: 16, alignItems: "center", flexWrap: "wrap" }}>
        <FilterPills options={["All", ...CATS]} active={filter} onChange={setFilter} />
        <div style={{ marginLeft: "auto", minWidth: 220 }}>
          <SearchInput value={search} onChange={e => setSearch(e.target.value)} placeholder="Search gallery…" />
        </div>
      </div>

      <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "rgba(243,236,223,0.4)", letterSpacing: "0.06em", marginBottom: 20 }}>
        {visible.length} item{visible.length !== 1 ? "s" : ""}
      </div>

      {/* Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 20 }}>
        {visible.map(g => (
          <div key={g.id}
            style={{ border: "1px solid var(--rule)", borderRadius: 12, overflow: "hidden", transition: "border-color 200ms, transform 200ms ease" }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(201,161,76,0.35)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--rule)"; e.currentTarget.style.transform = "translateY(0)"; }}
          >
            {/* Color swatch */}
            <div style={{
              width: "100%", aspectRatio: "4/3",
              background: `linear-gradient(150deg, ${g.color} 0%, #0a0a0e 100%)`,
              position: "relative", display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent 60%, rgba(0,0,0,0.5) 100%)" }} />
              <span style={{ fontFamily: "var(--mono)", fontSize: 9, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(243,236,223,0.4)", position: "relative" }}>
                {g.category}
              </span>
            </div>
            <div style={{ padding: "16px 18px 18px", background: "var(--ink-2)" }}>
              <div style={{ fontFamily: "var(--sans)", fontSize: 14, color: "var(--ivory)", marginBottom: 4 }}>{g.title}</div>
              <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "rgba(243,236,223,0.45)", marginBottom: 16, lineHeight: 1.5 }}>{g.caption}</div>
              <div style={{ display: "flex", gap: 8, borderTop: "1px solid var(--rule)", paddingTop: 12 }}>
                <Btn small onClick={() => openEdit(g)}>Edit</Btn>
                <Btn small danger onClick={() => setConfirm(g.id)}>Remove</Btn>
              </div>
            </div>
          </div>
        ))}

        {/* Add tile */}
        <button onClick={openAdd}
          style={{ background: "transparent", border: "2px dashed rgba(243,236,223,0.12)", borderRadius: 12, minHeight: 240, cursor: "pointer", color: "rgba(243,236,223,0.35)", fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", transition: "all 200ms", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12 }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(201,161,76,0.4)"; e.currentTarget.style.color = "var(--gold)"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(243,236,223,0.12)"; e.currentTarget.style.color = "rgba(243,236,223,0.35)"; }}
        >
          <span style={{ fontSize: 32 }}>+</span>
          Add photo
        </button>
      </div>

      {visible.length === 0 && items.length > 0 && (
        <div style={{ padding: "48px 0", textAlign: "center" }}>
          <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "rgba(243,236,223,0.35)", letterSpacing: "0.08em" }}>
            No gallery items match your search.
          </div>
        </div>
      )}

      {modal && (
        <Modal title={modal.mode === "add" ? "Add Gallery Photo" : "Edit Photo"} onClose={close}>
          <Field label="Title *">
            <Input value={modal.data.title} onChange={e => patch("title", e.target.value)} placeholder="e.g. Autumn Requiem — Nov 2025" autoFocus />
          </Field>
          <Field label="Caption">
            <Input value={modal.data.caption} onChange={e => patch("caption", e.target.value)} placeholder="Brief description of the photo" />
          </Field>
          <Field label="Category">
            <Select value={modal.data.category} onChange={e => patch("category", e.target.value)}>
              {CATS.map(c => <option key={c}>{c}</option>)}
            </Select>
          </Field>
          <Field label="Accent Color" hint="Sets the placeholder background tone">
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 4 }}>
              {COLORS.map(c => (
                <button
                  key={c.hex}
                  title={c.label}
                  onClick={() => patch("color", c.hex)}
                  style={{
                    width: 36, height: 36, borderRadius: 8, background: c.hex,
                    border: modal.data.color === c.hex ? "2px solid var(--gold)" : "2px solid transparent",
                    cursor: "pointer", transition: "border-color 140ms, transform 140ms",
                    transform: modal.data.color === c.hex ? "scale(1.12)" : "scale(1)",
                  }}
                />
              ))}
            </div>
          </Field>
          <div style={{ display: "flex", gap: 12, justifyContent: "flex-end", borderTop: "1px solid var(--rule)", paddingTop: 24 }}>
            <Btn onClick={close}>Cancel</Btn>
            <Btn variant="fill" onClick={save} disabled={!modal.data.title.trim()}>
              {modal.mode === "add" ? "Add Photo" : "Save Changes"}
            </Btn>
          </div>
        </Modal>
      )}

      {confirm && (
        <ConfirmDelete
          itemName={confirmItem?.title || "this gallery item"}
          onConfirm={() => del(confirm)}
          onCancel={() => setConfirm(null)}
        />
      )}
    </div>
  );
}
