"use client";
import { useState } from "react";
import {
  Badge, Btn, SectionHeader, Modal, Field, Input, Select,
  Textarea, FilterPills, SearchInput, ConfirmDelete, useToast,
} from "../_ui";
import { initPrograms, uid } from "../_data";

const TYPES    = ["Concert", "Worship", "Corporate", "Chamber", "Education", "Festival", "Outdoor"];
const STATUSES = ["Upcoming", "Archive", "Cancelled"];
const TABS     = ["Basic Info", "Detail Acara", "Galeri Dokumentasi"];

const emptyGalleryItem = { src: "", caption: "" };

const empty = {
  title: "", italic: "", tagline: "",
  date: "", day: "", time: "",
  type: "Concert", engagementType: "Concert",
  venue: "", status: "Upcoming",
  isSignature: false, color: "#2a2420", year: new Date().getFullYear(),
  // Detail Acara
  theme: "", location: "", description: "", documentation: "",
  // Gallery
  gallery: [],
};

/* ── Gallery item row ── */
function GalleryRow({ item, idx, onChange, onRemove }) {
  const inputStyle = {
    flex: 1, background: "rgba(243,236,223,0.04)",
    border: "1px solid rgba(243,236,223,0.18)", borderRadius: 6,
    color: "var(--ivory)", fontFamily: "var(--sans)", fontSize: 13,
    padding: "8px 12px", boxSizing: "border-box", outline: "none",
  };
  return (
    <div style={{
      display: "grid", gridTemplateColumns: "1fr 1fr auto",
      gap: 10, alignItems: "center",
      padding: "12px 14px",
      background: "rgba(243,236,223,0.025)",
      border: "1px solid rgba(243,236,223,0.1)",
      borderRadius: 8, marginBottom: 8,
    }}>
      <div>
        <div style={{ fontFamily: "var(--mono)", fontSize: 8, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(243,236,223,0.4)", marginBottom: 5 }}>
          URL Foto #{idx + 1}
        </div>
        <input
          value={item.src}
          onChange={e => onChange(idx, "src", e.target.value)}
          placeholder="/images/concerts/foto.jpg"
          style={inputStyle}
          onFocus={e => { e.currentTarget.style.borderColor = "rgba(201,161,76,0.55)"; }}
          onBlur={e => { e.currentTarget.style.borderColor = "rgba(243,236,223,0.18)"; }}
        />
      </div>
      <div>
        <div style={{ fontFamily: "var(--mono)", fontSize: 8, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(243,236,223,0.4)", marginBottom: 5 }}>
          Caption
        </div>
        <input
          value={item.caption}
          onChange={e => onChange(idx, "caption", e.target.value)}
          placeholder="Deskripsi foto…"
          style={inputStyle}
          onFocus={e => { e.currentTarget.style.borderColor = "rgba(201,161,76,0.55)"; }}
          onBlur={e => { e.currentTarget.style.borderColor = "rgba(243,236,223,0.18)"; }}
        />
      </div>
      <button
        onClick={() => onRemove(idx)}
        title="Hapus foto"
        style={{
          marginTop: 18,
          width: 32, height: 32, borderRadius: "50%",
          background: "rgba(180,40,40,0.12)",
          border: "1px solid rgba(180,40,40,0.3)",
          color: "#e07070", cursor: "pointer", fontSize: 14,
          display: "flex", alignItems: "center", justifyContent: "center",
          transition: "all 160ms ease",
        }}
        onMouseEnter={e => { e.currentTarget.style.background = "rgba(180,40,40,0.25)"; }}
        onMouseLeave={e => { e.currentTarget.style.background = "rgba(180,40,40,0.12)"; }}
      >✕</button>
    </div>
  );
}

/* ── Gallery preview thumbnail ── */
function GalleryPreview({ gallery }) {
  if (!gallery || gallery.length === 0) return null;
  return (
    <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 4 }}>
      {gallery.slice(0, 4).map((g, i) => (
        <div key={i} style={{
          width: 36, height: 36, borderRadius: 4, overflow: "hidden",
          background: "rgba(243,236,223,0.06)",
          border: "1px solid rgba(243,236,223,0.12)",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          {g.src ? (
            <img src={g.src} alt={g.caption} style={{ width: "100%", height: "100%", objectFit: "cover" }} onError={e => { e.currentTarget.style.display = "none"; }} />
          ) : (
            <span style={{ fontSize: 10, color: "rgba(243,236,223,0.3)" }}>⊞</span>
          )}
        </div>
      ))}
      {gallery.length > 4 && (
        <div style={{
          width: 36, height: 36, borderRadius: 4,
          background: "rgba(243,236,223,0.04)",
          border: "1px solid rgba(243,236,223,0.1)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: "var(--mono)", fontSize: 9, color: "rgba(243,236,223,0.4)",
        }}>+{gallery.length - 4}</div>
      )}
    </div>
  );
}

/* ── Main tab-based modal ── */
function ProgramModal({ modal, onClose, onPatch, onSave }) {
  const [tab, setTab] = useState(0);
  const d = modal.data;

  const patchGallery = (idx, key, val) => {
    const updated = d.gallery.map((g, i) => i === idx ? { ...g, [key]: val } : g);
    onPatch("gallery", updated);
  };

  const addGalleryItem = () => {
    onPatch("gallery", [...(d.gallery || []), { ...emptyGalleryItem }]);
  };

  const removeGalleryItem = (idx) => {
    onPatch("gallery", d.gallery.filter((_, i) => i !== idx));
  };

  const tabStyle = (i) => ({
    padding: "8px 16px",
    background: tab === i ? "rgba(201,161,76,0.15)" : "transparent",
    border: `1px solid ${tab === i ? "rgba(201,161,76,0.4)" : "rgba(243,236,223,0.12)"}`,
    borderRadius: 999,
    fontFamily: "var(--mono)", fontSize: 9, letterSpacing: "0.1em",
    textTransform: "uppercase",
    color: tab === i ? "var(--gold)" : "rgba(243,236,223,0.5)",
    cursor: "pointer", transition: "all 160ms ease",
  });

  return (
    <Modal
      title={modal.mode === "add" ? "Program Baru" : `Edit: ${d.title || "Program"}`}
      onClose={onClose}
      wide
    >
      {/* Tab navigation */}
      <div style={{ display: "flex", gap: 8, marginBottom: 28 }}>
        {TABS.map((t, i) => (
          <button key={t} style={tabStyle(i)} onClick={() => setTab(i)}>{t}</button>
        ))}
      </div>

      {/* ── Tab 0: Basic Info ── */}
      {tab === 0 && (
        <div>
          <Field label="Judul Program *">
            <Input value={d.title} onChange={e => onPatch("title", e.target.value)} placeholder="e.g. Senandung Senja" autoFocus />
          </Field>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 20px" }}>
            <Field label="Kata Italic (dalam judul)">
              <Input value={d.italic || ""} onChange={e => onPatch("italic", e.target.value)} placeholder="e.g. Senja" />
            </Field>
            <Field label="Tagline">
              <Input value={d.tagline || ""} onChange={e => onPatch("tagline", e.target.value)} placeholder="e.g. Mahler · Debussy" />
            </Field>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0 16px" }}>
            <Field label="Tanggal">
              <Input type="date" value={d.date} onChange={e => onPatch("date", e.target.value)} />
            </Field>
            <Field label="Hari (e.g. SAT)">
              <Input value={d.day || ""} onChange={e => onPatch("day", e.target.value)} placeholder="SAT" />
            </Field>
            <Field label="Waktu (e.g. 19:30 WIB)">
              <Input value={d.time || ""} onChange={e => onPatch("time", e.target.value)} placeholder="19:30 WIB" />
            </Field>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 20px" }}>
            <Field label="Jenis Program">
              <Select value={d.type} onChange={e => { onPatch("type", e.target.value); onPatch("engagementType", e.target.value); }}>
                {TYPES.map(t => <option key={t}>{t}</option>)}
              </Select>
            </Field>
            <Field label="Status">
              <Select value={d.status} onChange={e => onPatch("status", e.target.value)}>
                {STATUSES.map(s => <option key={s}>{s}</option>)}
              </Select>
            </Field>
          </div>
          <Field label="Venue">
            <Input value={d.venue} onChange={e => onPatch("venue", e.target.value)} placeholder="e.g. Aula Simfonia Jakarta" />
          </Field>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 20px" }}>
            <Field label="Tahun">
              <Input type="number" value={d.year || ""} onChange={e => onPatch("year", parseInt(e.target.value) || new Date().getFullYear())} />
            </Field>
            <Field label="Warna Aksen (hex)">
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <input
                  type="color"
                  value={d.color || "#2a2420"}
                  onChange={e => onPatch("color", e.target.value)}
                  style={{ width: 40, height: 38, borderRadius: 6, border: "1px solid rgba(243,236,223,0.18)", cursor: "pointer", padding: 2, background: "transparent" }}
                />
                <Input value={d.color || ""} onChange={e => onPatch("color", e.target.value)} placeholder="#2a2420" />
              </div>
            </Field>
          </div>
          <Field label="">
            <label style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
              <input
                type="checkbox"
                checked={!!d.isSignature}
                onChange={e => onPatch("isSignature", e.target.checked)}
                style={{ width: 16, height: 16, accentColor: "var(--gold)", cursor: "pointer" }}
              />
              <span style={{ fontFamily: "var(--sans)", fontSize: 13, color: "var(--ivory-dim)" }}>
                Tandai sebagai <strong style={{ color: "var(--gold)" }}>Signature Program</strong>
              </span>
            </label>
          </Field>
        </div>
      )}

      {/* ── Tab 1: Detail Acara ── */}
      {tab === 1 && (
        <div>
          <Field label="Tema / Konsep Acara">
            <Input value={d.theme || ""} onChange={e => onPatch("theme", e.target.value)} placeholder="e.g. East meets West — Sundanese pentatonic tradition" />
          </Field>
          <Field label="Lokasi Lengkap">
            <Input value={d.location || ""} onChange={e => onPatch("location", e.target.value)} placeholder="e.g. Aula Simfonia Jakarta, Kemayoran · 1,200 seats" />
          </Field>
          <Field label="Deskripsi Program">
            <Textarea
              value={d.description || ""}
              onChange={e => onPatch("description", e.target.value)}
              rows={5}
              placeholder="Tuliskan narasi program yang akan ditampilkan di halaman publik…"
            />
          </Field>
          <Field label="Catatan Dokumentasi">
            <Textarea
              value={d.documentation || ""}
              onChange={e => onPatch("documentation", e.target.value)}
              rows={4}
              placeholder="Catatan dokumentasi, running time, informasi press, dsb…"
            />
          </Field>
        </div>
      )}

      {/* ── Tab 2: Galeri Dokumentasi ── */}
      {tab === 2 && (
        <div>
          <div style={{
            display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16,
          }}>
            <div>
              <div style={{ fontFamily: "var(--sans)", fontSize: 14, color: "var(--ivory)", marginBottom: 3 }}>
                Foto Dokumentasi
              </div>
              <div style={{ fontFamily: "var(--mono)", fontSize: 9, color: "rgba(243,236,223,0.4)", letterSpacing: "0.06em" }}>
                {(d.gallery || []).length} foto · URL relatif atau absolut
              </div>
            </div>
            <Btn variant="fill" small onClick={addGalleryItem}>+ Tambah Foto</Btn>
          </div>

          {(d.gallery || []).length === 0 && (
            <div style={{
              padding: "40px 24px", textAlign: "center",
              border: "1px dashed rgba(243,236,223,0.15)", borderRadius: 8,
              marginBottom: 16,
            }}>
              <div style={{ fontSize: 24, marginBottom: 8, opacity: 0.25 }}>⊞</div>
              <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "rgba(243,236,223,0.3)", letterSpacing: "0.08em" }}>
                Belum ada foto — klik "+ Tambah Foto" untuk menambahkan
              </div>
            </div>
          )}

          {(d.gallery || []).map((item, idx) => (
            <GalleryRow
              key={idx}
              item={item}
              idx={idx}
              onChange={patchGallery}
              onRemove={removeGalleryItem}
            />
          ))}

          {(d.gallery || []).length > 0 && (
            <div style={{
              marginTop: 16, padding: "12px 14px",
              background: "rgba(201,161,76,0.04)",
              border: "1px solid rgba(201,161,76,0.15)", borderRadius: 8,
            }}>
              <div style={{ fontFamily: "var(--mono)", fontSize: 9, color: "rgba(201,161,76,0.7)", letterSpacing: "0.08em", marginBottom: 8 }}>
                PREVIEW GALERI
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(90px, 1fr))", gap: 8 }}>
                {d.gallery.map((g, i) => (
                  <div key={i} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                    <div style={{
                      width: "100%", aspectRatio: "4/3",
                      background: "rgba(243,236,223,0.04)",
                      border: "1px solid rgba(243,236,223,0.1)",
                      borderRadius: 4, overflow: "hidden",
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      {g.src ? (
                        <img
                          src={g.src} alt={g.caption}
                          style={{ width: "100%", height: "100%", objectFit: "cover" }}
                          onError={e => { e.currentTarget.style.display = "none"; }}
                        />
                      ) : (
                        <span style={{ fontSize: 18, opacity: 0.2 }}>⊞</span>
                      )}
                    </div>
                    <div style={{ fontFamily: "var(--mono)", fontSize: 8, color: "rgba(243,236,223,0.4)", lineHeight: 1.3, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {g.caption || "—"}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Footer buttons */}
      <div style={{ display: "flex", gap: 12, justifyContent: "flex-end", borderTop: "1px solid var(--rule)", paddingTop: 24, marginTop: 28 }}>
        <Btn onClick={onClose}>Batal</Btn>
        <Btn variant="fill" onClick={onSave} disabled={!d.title.trim()}>
          {modal.mode === "add" ? "Tambah Program" : "Simpan Perubahan"}
        </Btn>
      </div>
    </Modal>
  );
}

/* ── Main Programs View ── */
export default function ProgramsView() {
  const [items, setItems]     = useState(initPrograms);
  const [modal, setModal]     = useState(null);
  const [confirm, setConfirm] = useState(null);
  const [filter, setFilter]   = useState("All");
  const [search, setSearch]   = useState("");
  const { show, ToastEl }     = useToast();

  const visible = items.filter(i => {
    const matchStatus = filter === "All" || i.status === filter;
    const matchSearch = !search || i.title.toLowerCase().includes(search.toLowerCase()) || i.venue.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  const openAdd  = () => setModal({ mode: "add",  data: { ...empty, gallery: [] } });
  const openEdit = (p) => setModal({ mode: "edit", data: { ...p, gallery: p.gallery ? [...p.gallery] : [] } });
  const close    = () => setModal(null);
  const patch    = (k, v) => setModal(m => ({ ...m, data: { ...m.data, [k]: v } }));

  const save = () => {
    if (!modal.data.title.trim()) return;
    if (modal.mode === "add") {
      const newN = String(items.length + 1).padStart(2, "0");
      setItems(p => [{ ...modal.data, id: "P" + uid(), n: newN }, ...p]);
      show("Program berhasil ditambahkan.");
    } else {
      setItems(p => p.map(i => i.id === modal.data.id ? modal.data : i));
      show("Program berhasil diperbarui.");
    }
    close();
  };

  const del = (id) => {
    const item = items.find(i => i.id === id);
    setItems(p => p.filter(i => i.id !== id));
    setConfirm(null);
    show(`"${item?.title}" dihapus.`, "info");
  };

  const upcoming     = items.filter(i => i.status === "Upcoming").length;
  const archived     = items.filter(i => i.status === "Archive").length;
  const confirmItem  = confirm ? items.find(i => i.id === confirm) : null;

  return (
    <div>
      {ToastEl}
      <SectionHeader
        eyebrow="Season 2026"
        title="Programs"
        sub={`${upcoming} upcoming · ${archived} archived`}
        action={<Btn variant="fill" onClick={openAdd}>+ Program Baru</Btn>}
      />

      {/* Filters + search */}
      <div style={{ display: "flex", gap: 12, marginBottom: 16, alignItems: "center", flexWrap: "wrap" }}>
        <FilterPills options={["All", ...STATUSES]} active={filter} onChange={setFilter} />
        <div style={{ marginLeft: "auto", minWidth: 220 }}>
          <SearchInput value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari program…" />
        </div>
      </div>

      <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "rgba(243,236,223,0.4)", letterSpacing: "0.06em", marginBottom: 16 }}>
        {visible.length} program{visible.length !== 1 ? "s" : ""}
      </div>

      {/* Table */}
      <div style={{ background: "var(--ink-2)", border: "1px solid var(--rule)", borderRadius: 10, overflow: "hidden" }}>
        {/* Header */}
        <div style={{ display: "grid", gridTemplateColumns: "2fr 120px 110px 1.4fr 80px 160px", padding: "12px 24px", borderBottom: "1px solid var(--rule)", background: "rgba(243,236,223,0.025)" }}>
          {["Judul & Status", "Tanggal", "Jenis", "Venue", "Foto", ""].map(h => (
            <div key={h} style={{ fontFamily: "var(--mono)", fontSize: 9, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(243,236,223,0.4)" }}>{h}</div>
          ))}
        </div>

        {visible.length === 0 && (
          <div style={{ padding: "64px 24px", textAlign: "center" }}>
            <div style={{ fontSize: 28, marginBottom: 12, opacity: 0.3 }}>♩</div>
            <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "rgba(243,236,223,0.35)", letterSpacing: "0.08em" }}>
              {search ? `Tidak ada program yang cocok dengan "${search}"` : "Belum ada program — tambahkan di atas"}
            </div>
          </div>
        )}

        {visible.map(p => (
          <div
            key={p.id}
            style={{ display: "grid", gridTemplateColumns: "2fr 120px 110px 1.4fr 80px 160px", padding: "16px 24px", borderBottom: "1px solid var(--rule)", alignItems: "center", transition: "background 150ms" }}
            onMouseEnter={e => e.currentTarget.style.background = "rgba(243,236,223,0.025)"}
            onMouseLeave={e => e.currentTarget.style.background = "transparent"}
          >
            {/* Title + badge */}
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                <div style={{ fontFamily: "var(--serif)", fontSize: 16, color: "var(--ivory)" }}>{p.title}</div>
                {p.isSignature && (
                  <span style={{ fontFamily: "var(--mono)", fontSize: 7, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--gold)", background: "rgba(201,161,76,0.1)", border: "1px solid rgba(201,161,76,0.25)", borderRadius: 999, padding: "2px 7px" }}>
                    Signature
                  </span>
                )}
              </div>
              <Badge status={p.status} />
            </div>

            {/* Date */}
            <div>
              <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "rgba(243,236,223,0.6)" }}>{p.date}</div>
              {p.time && <div style={{ fontFamily: "var(--mono)", fontSize: 9, color: "rgba(243,236,223,0.3)", marginTop: 2 }}>{p.time}</div>}
            </div>

            {/* Type */}
            <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "rgba(243,236,223,0.5)", letterSpacing: "0.06em" }}>{p.type}</div>

            {/* Venue */}
            <div style={{ fontFamily: "var(--sans)", fontSize: 13, color: "rgba(243,236,223,0.6)", paddingRight: 12 }}>{p.venue}</div>

            {/* Gallery count */}
            <div>
              {p.gallery && p.gallery.length > 0 ? (
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ fontFamily: "var(--mono)", fontSize: 10, color: "rgba(243,236,223,0.5)" }}>⊞</span>
                  <span style={{ fontFamily: "var(--mono)", fontSize: 10, color: "rgba(243,236,223,0.5)" }}>{p.gallery.length}</span>
                </div>
              ) : (
                <span style={{ fontFamily: "var(--mono)", fontSize: 9, color: "rgba(243,236,223,0.2)" }}>—</span>
              )}
            </div>

            {/* Actions */}
            <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
              <Btn small onClick={() => openEdit(p)}>Edit</Btn>
              <Btn small danger onClick={() => setConfirm(p.id)}>Hapus</Btn>
            </div>
          </div>
        ))}
      </div>

      {/* Edit/Add Modal */}
      {modal && (
        <ProgramModal
          modal={modal}
          onClose={close}
          onPatch={patch}
          onSave={save}
        />
      )}

      {/* Confirm Delete */}
      {confirm && (
        <ConfirmDelete
          itemName={confirmItem?.title || "program ini"}
          onConfirm={() => del(confirm)}
          onCancel={() => setConfirm(null)}
        />
      )}
    </div>
  );
}
