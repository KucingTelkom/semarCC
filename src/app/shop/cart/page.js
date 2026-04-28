"use client";
import Nav from "../../components/Nav";
import Footer from "../../components/Footer";
import { useCart } from "../../components/CartContext";
import { useAuth } from "../../components/AuthContext";
import { TrashIcon } from "../../components/icons";
import { formatIDR, SHIPPING_FLAT_IDR } from "../_data";

function QtyStepper({ value, onChange }) {
  return (
    <div style={{
      display: "inline-flex", alignItems: "center",
      border: "1px solid var(--rule-strong)", borderRadius: 999, padding: "0 4px",
    }}>
      <button
        aria-label="Decrease quantity"
        className="hoverable"
        onClick={() => onChange(Math.max(0, value - 1))}
        style={{ width: 36, height: 36, background: "transparent", border: "none", color: "var(--ivory)", fontSize: 16 }}
      >−</button>
      <span style={{
        minWidth: 28, textAlign: "center",
        fontFamily: "var(--mono)", fontSize: 13, color: "var(--ivory)",
      }}>{value}</span>
      <button
        aria-label="Increase quantity"
        className="hoverable"
        onClick={() => onChange(Math.min(99, value + 1))}
        style={{ width: 36, height: 36, background: "transparent", border: "none", color: "var(--ivory)", fontSize: 16 }}
      >+</button>
    </div>
  );
}

export default function CartPage() {
  const { items, subtotal, count, setQty, removeItem } = useCart();
  const { user } = useAuth();
  const checkoutHref = user ? "/shop/checkout" : "/login?redirect=/shop/checkout";
  const shipping = items.length === 0 ? 0 : SHIPPING_FLAT_IDR;
  const total = subtotal + shipping;

  return (
    <>
      <Nav />

      {/* Header */}
      <section style={{ padding: "160px 0 40px", borderBottom: "1px solid var(--rule)" }}>
        <div className="container">
          <div className="meta" style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 24 }}>
            <a href="/" className="hoverable" style={{ color: "var(--ivory-dim)" }}>Home</a>
            <span style={{ opacity: 0.4 }}>·</span>
            <a href="/shop" className="hoverable" style={{ color: "var(--ivory-dim)" }}>Boutique</a>
            <span style={{ opacity: 0.4 }}>·</span>
            <span style={{ color: "var(--ivory)" }}>Cart</span>
          </div>
          <div className="eyebrow reveal" style={{ marginBottom: 16 }}>Your Bag</div>
          <h1 className="display reveal" style={{ fontSize: "clamp(48px, 7vw, 96px)", margin: 0, lineHeight: 0.98 }}>
            {count === 0 ? <>An empty <span className="display-italic" style={{ color: "var(--gold)" }}>house.</span></> : <>{count} item{count === 1 ? "" : "s"} <span className="display-italic" style={{ color: "var(--gold)" }}>set aside.</span></>}
          </h1>
        </div>
      </section>

      <section style={{ padding: "60px 0 140px" }}>
        <div className="container">
          {items.length === 0 ? (
            <div className="reveal" style={{
              padding: "80px 24px", textAlign: "center",
              border: "1px solid var(--rule)", borderRadius: 12,
            }}>
              <p style={{
                fontFamily: "var(--serif)", fontSize: "clamp(20px, 2.6vw, 28px)",
                lineHeight: 1.4, color: "var(--ivory-dim)",
                margin: "0 auto 32px", maxWidth: 520,
              }}>
                Nothing here yet. Browse vinyl pressings, programmes, and objects from the season.
              </p>
              <a href="/shop" className="btn btn-burgundy hoverable">
                Enter the Boutique <span className="arrow">→</span>
              </a>
            </div>
          ) : (
            <div className="cart-layout" style={{
              display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 64, alignItems: "start",
            }}>
              {/* Items */}
              <div>
                <div style={{
                  display: "grid", gridTemplateColumns: "1fr auto auto auto",
                  padding: "0 0 16px", borderBottom: "1px solid var(--rule)",
                  marginBottom: 8,
                }}>
                  <div className="eyebrow">Item</div>
                  <div className="eyebrow" style={{ width: 140, textAlign: "center" }}>Quantity</div>
                  <div className="eyebrow" style={{ width: 120, textAlign: "right" }}>Subtotal</div>
                  <div style={{ width: 40 }} />
                </div>

                {items.map((it) => (
                  <div
                    key={it.slug}
                    className="cart-row reveal"
                    style={{
                      display: "grid", gridTemplateColumns: "1fr auto auto auto",
                      alignItems: "center", gap: 16,
                      padding: "20px 0", borderBottom: "1px solid var(--rule)",
                    }}
                  >
                    <div style={{ display: "flex", gap: 16, alignItems: "center", minWidth: 0 }}>
                      <a href={`/shop/${it.slug}`} className="hoverable" style={{ flexShrink: 0 }}>
                        <div className="ph" data-label={it.category?.toUpperCase()} style={{
                          width: 84, height: 112, borderRadius: 6,
                          background: `linear-gradient(160deg, ${it.color || "#1d1d23"} 0%, #0e0e12 100%)`,
                          border: "1px solid var(--rule)",
                        }} />
                      </a>
                      <div style={{ minWidth: 0 }}>
                        <div className="eyebrow" style={{ marginBottom: 6 }}>{it.category}</div>
                        <a href={`/shop/${it.slug}`} className="hoverable" style={{
                          fontFamily: "var(--serif)", fontSize: 20, color: "var(--ivory)",
                          textDecoration: "none", lineHeight: 1.25, display: "block",
                          overflow: "hidden", textOverflow: "ellipsis",
                        }}>{it.name}</a>
                        <div style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--gold)", marginTop: 6 }}>
                          {formatIDR(it.priceIDR)}
                        </div>
                      </div>
                    </div>

                    <div style={{ width: 140, display: "flex", justifyContent: "center" }}>
                      <QtyStepper value={it.qty} onChange={(q) => setQty(it.slug, q)} />
                    </div>

                    <div style={{
                      width: 120, textAlign: "right",
                      fontFamily: "var(--mono)", fontSize: 14, color: "var(--ivory)",
                    }}>
                      {formatIDR(it.priceIDR * it.qty)}
                    </div>

                    <button
                      aria-label={`Remove ${it.name}`}
                      className="hoverable"
                      onClick={() => removeItem(it.slug)}
                      style={{
                        width: 40, height: 40, background: "transparent",
                        border: "1px solid var(--rule)", borderRadius: 999,
                        color: "var(--ivory-dim)",
                        display: "inline-flex", alignItems: "center", justifyContent: "center",
                        transition: "color 200ms ease, border-color 200ms ease",
                      }}
                    >
                      <TrashIcon />
                    </button>
                  </div>
                ))}

                <div style={{ marginTop: 32 }}>
                  <a href="/shop" className="hoverable" style={{
                    fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.1em",
                    color: "var(--ivory-dim)", textTransform: "uppercase",
                  }}>
                    ← Continue shopping
                  </a>
                </div>
              </div>

              {/* Summary */}
              <aside style={{
                position: "sticky", top: 120,
                padding: 28,
                background: "var(--ink-2)",
                border: "1px solid var(--rule)", borderRadius: 12,
              }}>
                <div className="eyebrow" style={{ marginBottom: 20 }}>Order Summary</div>

                <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 24 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--mono)", fontSize: 13, color: "var(--ivory-dim)" }}>
                    <span>Subtotal ({count} item{count === 1 ? "" : "s"})</span>
                    <span style={{ color: "var(--ivory)" }}>{formatIDR(subtotal)}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--mono)", fontSize: 13, color: "var(--ivory-dim)" }}>
                    <span>Shipping (flat, Indonesia-wide)</span>
                    <span style={{ color: "var(--ivory)" }}>{formatIDR(shipping)}</span>
                  </div>
                </div>

                <div style={{
                  display: "flex", justifyContent: "space-between", alignItems: "baseline",
                  paddingTop: 20, borderTop: "1px solid var(--rule)",
                  marginBottom: 24,
                }}>
                  <div className="eyebrow">Total</div>
                  <div style={{ fontFamily: "var(--mono)", fontSize: 22, color: "var(--gold)", letterSpacing: "0.04em" }}>
                    {formatIDR(total)}
                  </div>
                </div>

                <a
                  href={checkoutHref}
                  className="btn btn-burgundy hoverable"
                  style={{ width: "100%", justifyContent: "center" }}
                >
                  Proceed to Checkout <span className="arrow">→</span>
                </a>

                {!user && (
                  <p style={{
                    fontFamily: "var(--mono)", fontSize: 10, color: "var(--gold)",
                    margin: "12px 0 0", letterSpacing: "0.08em", textAlign: "center", lineHeight: 1.6,
                  }}>
                    You&apos;ll need to sign in to complete your order.
                  </p>
                )}

                <p style={{
                  fontFamily: "var(--mono)", fontSize: 10, color: "var(--ivory-dim)",
                  margin: "12px 0 0", letterSpacing: "0.08em", textAlign: "center", lineHeight: 1.6,
                }}>
                  Secure payment via Midtrans · Cards, GoPay, OVO, virtual account, and bank transfer
                </p>
              </aside>
            </div>
          )}
        </div>
      </section>

      <Footer />
      <style dangerouslySetInnerHTML={{ __html: `
        @media (max-width: 900px) {
          .cart-layout { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
        @media (max-width: 640px) {
          .cart-row { grid-template-columns: 1fr auto !important; row-gap: 16px !important; }
          .cart-row > :nth-child(2) { width: auto !important; grid-column: 1 / -1; justify-content: flex-start !important; }
          .cart-row > :nth-child(3) { width: auto !important; grid-column: 1 / -1; text-align: left !important; }
          .cart-row > :nth-child(4) { grid-column: 2; grid-row: 1; align-self: start; justify-self: end; }
        }
      `}} />
    </>
  );
}
