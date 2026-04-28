"use client";
import { useState } from "react";
import { Badge, Btn, SectionHeader, Modal, Field, Input, Select, FilterPills, SearchInput, ConfirmDelete, useToast } from "../_ui";
import { initShop, formatIDR, uid } from "../_data";

const CATS     = ["Vinyl", "Print", "Apparel", "Accessories"];
const STATUSES = ["Active", "Draft", "Sold Out"];
const empty    = { name: "", slug: "", category: "Vinyl", priceIDR: "", stock: "", status: "Active", description: "", detail: "", image: null };

export default function ShopView() {
  const [items, setItems]   = useState(initShop);
  const [modal, setModal]   = useState(null);
  const [confirm, setConfirm] = useState(null);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const { show, ToastEl }   = useToast();

  const visible = items.filter(i => {
    const matchCat = filter === "All" || i.category === filter;
    const matchSearch = !search || i.name.toLowerCase().includes(search.toLowerCase()) || i.slug.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const openAdd  = () => setModal({ mode: "add",  data: { ...empty } });
  const openEdit = (item) => setModal({ mode: "edit", data: { ...item } });
  const closeModal = () => setModal(null);
  const patch    = (k, v) => setModal(m => ({ ...m, data: { ...m.data, [k]: v } }));

  const save = () => {
    const d = modal.data;
    if (!d.name.trim()) return;
    const slug = d.slug.trim() || d.name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
    if (modal.mode === "add") {
      setItems(prev => [{ ...d, id: "S" + uid(), slug, priceIDR: Number(d.priceIDR) || 0, stock: Number(d.stock) || 0 }, ...prev]);
      show("Product added to shop.");
    } else {
      setItems(prev => prev.map(i => i.id === d.id ? { ...d, slug, priceIDR: Number(d.priceIDR) || 0, stock: Number(d.stock) || 0 } : i));
      show("Product updated.");
    }
    closeModal();
  };

  const del = (id) => {
    const item = items.find(i => i.id === id);
    setItems(prev => prev.filter(i => i.id !== id));
    setConfirm(null);
    show(`"${item?.name}" removed.`, "info");
  };

  const confirmItem = confirm ? items.find(i => i.id === confirm) : null;

  return (
    <div>
      {ToastEl}
      <SectionHeader
        eyebrow="Orchestra Boutique"
        title="Shop Products"
        sub={`${items.filter(i => i.status === "Active").length} active · ${items.filter(i => i.stock === 0).length} sold out`}
        action={<Btn variant="fill" onClick={openAdd}>+ New Product</Btn>}
      />

      {/* Filters + search */}
      <div style={{ display: "flex", gap: 12, marginBottom: 28, alignItems: "center", flexWrap: "wrap" }}>
        <FilterPills options={["All", ...CATS]} active={filter} onChange={setFilter} />
        <div style={{ marginLeft: "auto", minWidth: 220 }}>
          <SearchInput value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products…" />
        </div>
      </div>

      {/* Count label */}
      <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "rgba(243,236,223,0.4)", letterSpacing: "0.06em", marginBottom: 16 }}>
        {visible.length} product{visible.length !== 1 ? "s" : ""}{search && ` matching "${search}"`}
      </div>

      {/* Table */}
      <div style={{ background: "var(--ink-2)", border: "1px solid var(--rule)", borderRadius: 10, overflow: "hidden" }}>
        {/* Header */}
        <div style={{ display: "grid", gridTemplateColumns: "2fr 120px 130px 80px 110px 148px", padding: "12px 24px", borderBottom: "1px solid var(--rule)", background: "rgba(243,236,223,0.025)" }}>
          {["Product", "Category", "Price (IDR)", "Stock", "Status", ""].map(h => (
            <div key={h} style={{ fontFamily: "var(--mono)", fontSize: 9, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(243,236,223,0.4)" }}>{h}</div>
          ))}
        </div>

        {visible.length === 0 && (
          <div style={{ padding: "64px 24px", textAlign: "center" }}>
            <div style={{ fontSize: 28, marginBottom: 12, opacity: 0.3 }}>⊙</div>
            <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "rgba(243,236,223,0.35)", letterSpacing: "0.08em" }}>
              {search ? `No products match "${search}"` : "No products yet — add one above"}
            </div>
          </div>
        )}

        {visible.map(item => (
          <div
            key={item.id}
            style={{
              display: "grid", gridTemplateColumns: "2fr 120px 130px 80px 110px 148px",
              padding: "16px 24px", borderBottom: "1px solid var(--rule)", alignItems: "center",
              transition: "background 150ms ease",
            }}
            onMouseEnter={e => e.currentTarget.style.background = "rgba(243,236,223,0.025)"}
            onMouseLeave={e => e.currentTarget.style.background = "transparent"}
          >
            <div>
              <div style={{ fontFamily: "var(--sans)", fontSize: 14, color: "var(--ivory)", marginBottom: 3 }}>{item.name}</div>
              <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "rgba(243,236,223,0.4)" }}>{item.slug}</div>
            </div>
            <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "rgba(243,236,223,0.5)", letterSpacing: "0.06em" }}>{item.category}</div>
            <div style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--gold)", letterSpacing: "0.02em" }}>{formatIDR(item.priceIDR)}</div>
            <div style={{ fontFamily: "var(--mono)", fontSize: 14, color: item.stock === 0 ? "#e07070" : item.stock < 10 ? "#d4a26a" : "var(--ivory)", fontWeight: 500 }}>
              {item.stock}
              {item.stock > 0 && item.stock < 10 && (
                <span style={{ fontSize: 9, color: "#d4a26a", marginLeft: 4, letterSpacing: "0.06em" }}>low</span>
              )}
            </div>
            <Badge status={item.status} />
            <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
              <Btn small onClick={() => openEdit(item)}>Edit</Btn>
              <Btn small danger onClick={() => setConfirm(item.id)}>Delete</Btn>
            </div>
          </div>
        ))}
      </div>

      {/* Add/Edit Modal */}
      {modal && (
        <Modal title={modal.mode === "add" ? "New Product" : "Edit Product"} onClose={closeModal} wide>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 24px" }}>
            <div style={{ gridColumn: "1/-1" }}>
              <Field label="Product Name *">
                <Input value={modal.data.name} onChange={e => patch("name", e.target.value)} placeholder="e.g. Limited Vinyl — Autumn Requiem" autoFocus />
              </Field>
            </div>
            <Field label="Slug (URL path)" hint="Auto-generated from name if left blank">
              <Input value={modal.data.slug} onChange={e => patch("slug", e.target.value)} placeholder="autumn-requiem-vinyl" />
            </Field>
            <Field label="Category">
              <Select value={modal.data.category} onChange={e => patch("category", e.target.value)}>
                {CATS.map(c => <option key={c} value={c}>{c}</option>)}
              </Select>
            </Field>
            <Field label="Price (IDR)">
              <Input type="number" value={modal.data.priceIDR} onChange={e => patch("priceIDR", e.target.value)} placeholder="650000" />
            </Field>
            <Field label="Stock quantity">
              <Input type="number" value={modal.data.stock} onChange={e => patch("stock", e.target.value)} placeholder="100" />
            </Field>
            <div style={{ gridColumn: "1/-1" }}>
              <Field label="Status">
                <Select value={modal.data.status} onChange={e => patch("status", e.target.value)}>
                  {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                </Select>
              </Field>
            </div>
            <div style={{ gridColumn: "1/-1" }}>
              <Field label="Description">
                <textarea
                  value={modal.data.description || ""}
                  onChange={e => patch("description", e.target.value)}
                  placeholder="Full product description..."
                  style={{
                    width: "100%", background: "transparent", border: "1px solid var(--rule-strong)",
                    borderRadius: 6, color: "var(--ivory)", fontFamily: "var(--sans)", fontSize: 14,
                    padding: "10px 14px", minHeight: 80, outline: "none", resize: "vertical"
                  }}
                />
              </Field>
            </div>
            <div style={{ gridColumn: "1/-1" }}>
              <Field label="Detail (Bullet points)">
                <Input value={modal.data.detail || ""} onChange={e => patch("detail", e.target.value)} placeholder="e.g. 180g audiophile vinyl · Double LP" />
              </Field>
            </div>
            <div style={{ gridColumn: "1/-1" }}>
              <Field label="Product Image (JPG)">
                <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
                  {modal.data.image ? (
                    <div style={{
                      width: 60, height: 80, background: "var(--ink-2)", borderRadius: 4,
                      border: "1px solid var(--rule)", overflow: "hidden"
                    }}>
                      <img src={modal.data.image} alt="Preview" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    </div>
                  ) : (
                    <div style={{
                      width: 60, height: 80, background: "rgba(243,236,223,0.02)", borderRadius: 4,
                      border: "1px dashed var(--rule-strong)", display: "flex", alignItems: "center", justifyContent: "center",
                      color: "rgba(243,236,223,0.2)", fontSize: 10, fontFamily: "var(--mono)"
                    }}>
                      3:4
                    </div>
                  )}
                  <input
                    type="file"
                    accept=".jpg, .jpeg"
                    onChange={e => {
                      const file = e.target.files[0];
                      if (file && (file.type === "image/jpeg" || file.name.toLowerCase().endsWith(".jpg") || file.name.toLowerCase().endsWith(".jpeg"))) {
                        const reader = new FileReader();
                        reader.onload = (ev) => patch("image", ev.target.result);
                        reader.readAsDataURL(file);
                      } else if (file) {
                        show("Please upload a valid JPG image.");
                      }
                    }}
                    style={{ color: "var(--ivory-dim)", fontSize: 12, fontFamily: "var(--mono)" }}
                  />
                </div>
              </Field>
            </div>
          </div>

          {/* Stock preview */}
          {modal.data.priceIDR && modal.data.stock && (
            <div style={{ background: "rgba(201,161,76,0.06)", border: "1px solid rgba(201,161,76,0.2)", borderRadius: 8, padding: "14px 18px", marginBottom: 24, display: "flex", justifyContent: "space-between" }}>
              <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "rgba(243,236,223,0.5)", letterSpacing: "0.08em" }}>Inventory value preview</div>
              <div style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--gold)" }}>
                {formatIDR(Number(modal.data.priceIDR) * Number(modal.data.stock))}
              </div>
            </div>
          )}

          <div style={{ display: "flex", gap: 12, justifyContent: "flex-end", borderTop: "1px solid var(--rule)", paddingTop: 24 }}>
            <Btn onClick={closeModal}>Cancel</Btn>
            <Btn variant="fill" onClick={save} disabled={!modal.data.name.trim()}>
              {modal.mode === "add" ? "Add Product" : "Save Changes"}
            </Btn>
          </div>
        </Modal>
      )}

      {/* Confirm delete */}
      {confirm && (
        <ConfirmDelete
          itemName={confirmItem?.name || "this product"}
          onConfirm={() => del(confirm)}
          onCancel={() => setConfirm(null)}
        />
      )}
    </div>
  );
}
