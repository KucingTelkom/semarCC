"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Nav from "../../components/Nav";
import Footer from "../../components/Footer";
import { useCart } from "../../components/CartContext";
import { useAuth } from "../../components/AuthContext";
import { formatIDR, SHIPPING_FLAT_IDR } from "../_data";

const inputStyle = {
  width: "100%",
  background: "var(--ink-2)",
  border: "1px solid var(--rule-strong)",
  borderRadius: 6,
  padding: "14px 16px",
  color: "var(--ivory)",
  fontFamily: "var(--sans)",
  fontSize: 15,
  outline: "none",
  transition: "border-color 200ms ease",
};

function Field({ label, name, value, onChange, type = "text", required, placeholder, half }) {
  return (
    <div style={{ gridColumn: half ? "span 1" : "span 2" }}>
      <label style={{
        display: "block",
        fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.16em",
        textTransform: "uppercase", color: "var(--ivory-dim)", marginBottom: 10,
      }}>
        {label}{required && <span style={{ color: "var(--gold)" }}> *</span>}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        className="hoverable"
        style={inputStyle}
        onFocus={(e) => (e.target.style.borderColor = "var(--gold)")}
        onBlur={(e) => (e.target.style.borderColor = "var(--rule-strong)")}
      />
    </div>
  );
}

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, count, clear } = useCart();
  const { user, hydrated: authHydrated } = useAuth();

  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    notes: "",
  });

  // Pre-fill from user context once auth is hydrated
  useEffect(() => {
    if (authHydrated && user) {
      const nameParts = (user.name || "").split(" ");
      setForm((f) => ({
        ...f,
        firstName: f.firstName || nameParts[0] || "",
        lastName: f.lastName || nameParts.slice(1).join(" ") || "",
        email: f.email || user.email || "",
      }));
    }
  }, [authHydrated, user]);

  // Auth guard — redirect to login if not signed in
  useEffect(() => {
    if (authHydrated && !user) {
      router.replace("/login?redirect=/shop/checkout");
    }
  }, [authHydrated, user, router]);

  // Redirect if cart is empty (after hydration)
  useEffect(() => {
    if (hydrated && authHydrated && user && items.length === 0) {
      const t = setTimeout(() => router.push("/shop/cart"), 800);
      return () => clearTimeout(t);
    }
  }, [hydrated, authHydrated, user, items.length, router]);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [snapMissing, setSnapMissing] = useState(false);

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const shipping = items.length === 0 ? 0 : SHIPPING_FLAT_IDR;
  const total = subtotal + shipping;

  const handlePay = async (e) => {
    e.preventDefault();
    setError(null);

    if (typeof window === "undefined" || !window.snap || typeof window.snap.pay !== "function") {
      setSnapMissing(true);
      setError(
        "Midtrans Snap belum ter-load. Pastikan NEXT_PUBLIC_MIDTRANS_CLIENT_KEY sudah diisi di .env.local dan server di-restart."
      );
      return;
    }

    setSubmitting(true);
    try {
      const resp = await fetch("/api/midtrans/charge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({ slug: i.slug, qty: i.qty })),
          customer: form,
        }),
      });
      const data = await resp.json();
      if (!resp.ok || !data.token) {
        throw new Error(data.error || "Gagal membuat transaksi.");
      }

      const { token, order_id } = data;

      window.snap.pay(token, {
        onSuccess: () => {
          clear();
          router.push(`/shop/success?order_id=${order_id}&status=success`);
        },
        onPending: () => {
          clear();
          router.push(`/shop/success?order_id=${order_id}&status=pending`);
        },
        onError: (result) => {
          setError(result?.status_message || "Pembayaran gagal. Silakan coba lagi.");
          setSubmitting(false);
        },
        onClose: () => {
          setSubmitting(false);
        },
      });
    } catch (err) {
      setError(err.message || "Terjadi kesalahan.");
      setSubmitting(false);
    }
  };

  // Loading state while auth hydrates
  if (!authHydrated) {
    return (
      <>
        <Nav />
        <div style={{ minHeight: "60vh" }} />
        <Footer />
      </>
    );
  }

  // If no user (redirect will fire), show blank
  if (!user) return null;

  if (hydrated && user && items.length === 0) {
    return (
      <>
        <Nav />
        <section style={{ minHeight: "70vh", display: "flex", alignItems: "center", padding: "140px 0" }}>
          <div className="container" style={{ textAlign: "center" }}>
            <div className="eyebrow" style={{ marginBottom: 16 }}>Checkout</div>
            <h1 className="display" style={{ fontSize: "clamp(36px, 5vw, 64px)", margin: "0 0 24px" }}>
              Your bag is empty.
            </h1>
            <a href="/shop" className="btn btn-burgundy hoverable">
              Enter the Boutique <span className="arrow">→</span>
            </a>
          </div>
        </section>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Nav />

      {/* Header */}
      <section style={{ padding: "160px 0 40px", borderBottom: "1px solid var(--rule)" }}>
        <div className="container">
          <div className="meta" style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 24 }}>
            <a href="/shop" className="hoverable" style={{ color: "var(--ivory-dim)" }}>Boutique</a>
            <span style={{ opacity: 0.4 }}>·</span>
            <a href="/shop/cart" className="hoverable" style={{ color: "var(--ivory-dim)" }}>Cart</a>
            <span style={{ opacity: 0.4 }}>·</span>
            <span style={{ color: "var(--ivory)" }}>Checkout</span>
          </div>
          <div className="eyebrow reveal" style={{ marginBottom: 16 }}>Checkout</div>
          <h1 className="display reveal" style={{ fontSize: "clamp(48px, 7vw, 96px)", margin: 0, lineHeight: 0.98 }}>
            Final <span className="display-italic" style={{ color: "var(--gold)" }}>movement.</span>
          </h1>
        </div>
      </section>

      <section style={{ padding: "60px 0 140px" }}>
        <div className="container">
          <div className="checkout-layout" style={{
            display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 64, alignItems: "start",
          }}>
            {/* Form */}
            <form onSubmit={handlePay} className="reveal">
              <div className="eyebrow" style={{ marginBottom: 24 }}>Contact</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 40 }}>
                <Field label="First name" name="firstName" value={form.firstName} onChange={onChange} required half />
                <Field label="Last name" name="lastName" value={form.lastName} onChange={onChange} half />
                <Field label="Email" name="email" type="email" value={form.email} onChange={onChange} required placeholder="your@address.com" />
                <Field label="Phone (WhatsApp)" name="phone" value={form.phone} onChange={onChange} placeholder="+62 8…" />
              </div>

              <div className="eyebrow" style={{ marginBottom: 24 }}>Shipping Address</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 40 }}>
                <Field label="Street address" name="address" value={form.address} onChange={onChange} placeholder="Jl. …" />
                <Field label="City" name="city" value={form.city} onChange={onChange} half />
                <Field label="Postal code" name="postalCode" value={form.postalCode} onChange={onChange} half />
              </div>

              <div className="eyebrow" style={{ marginBottom: 16 }}>Notes (optional)</div>
              <div style={{ marginBottom: 32 }}>
                <textarea
                  name="notes"
                  value={form.notes}
                  onChange={onChange}
                  rows={3}
                  placeholder="Anything we should know about delivery."
                  className="hoverable"
                  style={{ ...inputStyle, resize: "vertical", minHeight: 96 }}
                  onFocus={(e) => (e.target.style.borderColor = "var(--gold)")}
                  onBlur={(e) => (e.target.style.borderColor = "var(--rule-strong)")}
                />
              </div>

              {error && (
                <div style={{
                  padding: "14px 16px", marginBottom: 24,
                  border: "1px solid rgba(255,140,140,0.4)",
                  background: "rgba(120,30,40,0.18)", borderRadius: 8,
                  color: "#ffd2d2",
                  fontFamily: "var(--mono)", fontSize: 12, lineHeight: 1.6,
                }}>
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="btn btn-burgundy hoverable"
                disabled={submitting}
                style={{
                  width: "100%", justifyContent: "center", padding: "20px 28px",
                  opacity: submitting ? 0.6 : 1,
                  pointerEvents: submitting ? "none" : "auto",
                }}
              >
                {submitting ? "Opening Midtrans…" : `Pay ${formatIDR(total)} via Midtrans`}
                {!submitting && <span className="arrow">→</span>}
              </button>

              <p style={{
                fontFamily: "var(--mono)", fontSize: 10, color: "var(--ivory-dim)",
                margin: "16px 0 0", letterSpacing: "0.08em", textAlign: "center", lineHeight: 1.6,
              }}>
                {snapMissing
                  ? "Snap.js tidak ter-load — cek NEXT_PUBLIC_MIDTRANS_CLIENT_KEY di .env.local."
                  : "Anda akan diarahkan ke Midtrans Snap untuk memilih metode pembayaran."}
              </p>
            </form>

            {/* Summary */}
            <aside style={{
              position: "sticky", top: 120,
              padding: 28,
              background: "var(--ink-2)",
              border: "1px solid var(--rule)", borderRadius: 12,
            }}>
              <div className="eyebrow" style={{ marginBottom: 20 }}>Your Order</div>

              <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 24 }}>
                {items.map((it) => (
                  <div key={it.slug} style={{ display: "flex", gap: 12, alignItems: "center" }}>
                    <div className="ph" style={{
                      width: 48, height: 64, flexShrink: 0, borderRadius: 4,
                      background: `linear-gradient(160deg, ${it.color || "#1d1d23"} 0%, #0e0e12 100%)`,
                      border: "1px solid var(--rule)",
                    }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{
                        fontFamily: "var(--serif)", fontSize: 15, lineHeight: 1.3,
                        overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                      }}>{it.name}</div>
                      <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--ivory-dim)", marginTop: 2 }}>
                        {it.qty} × {formatIDR(it.priceIDR)}
                      </div>
                    </div>
                    <div style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--ivory)", whiteSpace: "nowrap" }}>
                      {formatIDR(it.priceIDR * it.qty)}
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ borderTop: "1px solid var(--rule)", paddingTop: 16, display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--mono)", fontSize: 13, color: "var(--ivory-dim)" }}>
                  <span>Subtotal ({count} item{count === 1 ? "" : "s"})</span>
                  <span style={{ color: "var(--ivory)" }}>{formatIDR(subtotal)}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--mono)", fontSize: 13, color: "var(--ivory-dim)" }}>
                  <span>Shipping</span>
                  <span style={{ color: "var(--ivory)" }}>{formatIDR(shipping)}</span>
                </div>
              </div>

              <div style={{
                display: "flex", justifyContent: "space-between", alignItems: "baseline",
                paddingTop: 18, marginTop: 12, borderTop: "1px solid var(--rule)",
              }}>
                <div className="eyebrow">Total</div>
                <div style={{ fontFamily: "var(--mono)", fontSize: 22, color: "var(--gold)", letterSpacing: "0.04em" }}>
                  {formatIDR(total)}
                </div>
              </div>

              <a href="/shop/cart" className="hoverable" style={{
                display: "block", marginTop: 20,
                fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.1em",
                color: "var(--ivory-dim)", textTransform: "uppercase", textAlign: "center",
              }}>
                ← Edit Cart
              </a>
            </aside>
          </div>
        </div>
      </section>

      <Footer />
      <style>{`
        @media (max-width: 900px) {
          .checkout-layout { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </>
  );
}
