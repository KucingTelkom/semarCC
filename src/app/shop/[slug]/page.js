"use client";
import { useState } from "react";
import { useParams } from "next/navigation";
import Nav from "../../components/Nav";
import Footer from "../../components/Footer";
import { useCart } from "../../components/CartContext";
import { products, formatIDR } from "../_data";

export default function ProductDetailPage() {
  const { slug } = useParams();
  const product = products.find(p => p.slug === slug);
  const related = products.filter(p => p.slug !== slug && p.category === product?.category).slice(0, 3);

  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <>
        <Nav />
        <div style={{ minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ textAlign: "center" }}>
            <div className="eyebrow" style={{ marginBottom: 16 }}>Not found</div>
            <h1 className="display" style={{ fontSize: 48, margin: "0 0 24px" }}>Product not found</h1>
            <a href="/shop" className="btn btn-ghost hoverable">Return to Boutique <span className="arrow">→</span></a>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  const handleAdd = () => {
    addItem({
      slug: product.slug,
      name: product.name,
      priceIDR: product.priceIDR,
      category: product.category,
      color: product.color,
      qty,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <>
      <Nav />

      {/* Breadcrumb */}
      <div style={{ padding: "120px 0 0" }}>
        <div className="container">
          <div className="meta" style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <a href="/" className="hoverable" style={{ color: "var(--ivory-dim)" }}>Home</a>
            <span style={{ opacity: 0.4 }}>·</span>
            <a href="/shop" className="hoverable" style={{ color: "var(--ivory-dim)" }}>Boutique</a>
            <span style={{ opacity: 0.4 }}>·</span>
            <span style={{ color: "var(--ivory)" }}>{product.name}</span>
          </div>
        </div>
      </div>

      {/* Product */}
      <section style={{ padding: "48px 0 120px" }}>
        <div className="container">
          <div className="product-grid" style={{
            display: "grid", gridTemplateColumns: "1fr 1fr",
            gap: 80, alignItems: "start",
          }}>
            {/* Image */}
            <div className="reveal">
              <div className="ph" data-label={product.category.toUpperCase()} style={{
                width: "100%", aspectRatio: "3/4",
                background: `linear-gradient(160deg, ${product.color} 0%, #0e0e12 100%)`,
                borderRadius: 12, border: "1px solid var(--rule)",
                position: "relative", overflow: "hidden",
              }}>
                {product.image && (
                  <img src={product.image} alt={product.name} style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", top: 0, left: 0, zIndex: 1 }} />
                )}
              </div>
            </div>

            {/* Info */}
            <div className="reveal" style={{ paddingTop: 12 }}>
              <div className="eyebrow" style={{ marginBottom: 16 }}>{product.category}</div>
              <h1 className="display" style={{ fontSize: "clamp(28px, 4vw, 52px)", margin: "0 0 12px", lineHeight: 1.1 }}>
                {product.name}
              </h1>
              <div style={{ fontFamily: "var(--mono)", fontSize: 22, color: "var(--gold)", letterSpacing: "0.04em", marginBottom: 32 }}>
                {formatIDR(product.priceIDR)}
              </div>

              <p style={{
                fontFamily: "var(--serif)", fontSize: "clamp(16px, 1.8vw, 20px)",
                lineHeight: 1.65, color: "var(--ivory-dim)", margin: "0 0 32px",
              }}>
                {product.description}
              </p>

              <div style={{
                padding: "20px 0", borderTop: "1px solid var(--rule)", borderBottom: "1px solid var(--rule)",
                marginBottom: 32,
              }}>
                <div className="eyebrow" style={{ marginBottom: 12 }}>Details</div>
                <p style={{ fontFamily: "var(--mono)", fontSize: 12, lineHeight: 1.8, color: "var(--ivory-dim)", margin: 0 }}>
                  {product.detail}
                </p>
              </div>

              {/* Qty + Add */}
              <div style={{ display: "flex", gap: 16, alignItems: "stretch", marginBottom: 16 }}>
                <div style={{
                  display: "inline-flex", alignItems: "center",
                  border: "1px solid var(--rule-strong)", borderRadius: 999,
                  padding: "0 4px",
                }}>
                  <button
                    aria-label="Decrease quantity"
                    className="hoverable"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    style={{
                      width: 44, height: 44, background: "transparent", border: "none",
                      color: "var(--ivory)", fontSize: 18, lineHeight: 1,
                    }}
                  >−</button>
                  <span style={{
                    minWidth: 32, textAlign: "center",
                    fontFamily: "var(--mono)", fontSize: 14, color: "var(--ivory)",
                  }}>{qty}</span>
                  <button
                    aria-label="Increase quantity"
                    className="hoverable"
                    onClick={() => setQty((q) => Math.min(99, q + 1))}
                    style={{
                      width: 44, height: 44, background: "transparent", border: "none",
                      color: "var(--ivory)", fontSize: 18, lineHeight: 1,
                    }}
                  >+</button>
                </div>

                <button
                  className="btn btn-burgundy hoverable"
                  onClick={handleAdd}
                  style={{ flex: 1, justifyContent: "center", padding: "0 28px" }}
                >
                  {added ? "✓ Added to Cart" : `Add to Cart — ${formatIDR(product.priceIDR * qty)}`}
                </button>
              </div>

              <a
                href="/shop/cart"
                className="btn btn-ghost hoverable"
                style={{ width: "100%", justifyContent: "center" }}
              >
                View Cart <span className="arrow">→</span>
              </a>

              <p style={{
                fontFamily: "var(--mono)", fontSize: 11, color: "var(--ivory-dim)",
                margin: "16px 0 0", letterSpacing: "0.06em", textAlign: "center",
              }}>
                Shipping available Indonesia-wide · Estimated 3–7 business days
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Related products */}
      {related.length > 0 && (
        <section style={{ padding: "80px 0 120px", borderTop: "1px solid var(--rule)" }}>
          <div className="container">
            <div className="eyebrow reveal" style={{ marginBottom: 40 }}>More from {product.category}</div>
            <div className="related-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 40 }}>
              {related.map(rel => (
                <a key={rel.slug} href={`/shop/${rel.slug}`} className="hoverable reveal" style={{ textDecoration: "none" }}>
                  <div className="ph" data-label={rel.category} style={{
                    width: "100%", aspectRatio: "3/4",
                    background: `linear-gradient(160deg, ${rel.color} 0%, #0e0e12 100%)`,
                    borderRadius: 8, marginBottom: 16,
                    border: "1px solid var(--rule)",
                    position: "relative", overflow: "hidden",
                  }}>
                    {rel.image && (
                      <img src={rel.image} alt={rel.name} style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", top: 0, left: 0, zIndex: 1 }} />
                    )}
                  </div>
                  <div className="eyebrow" style={{ marginBottom: 6 }}>{rel.category}</div>
                  <div style={{ fontFamily: "var(--serif)", fontSize: 18, lineHeight: 1.3, marginBottom: 6 }}>{rel.name}</div>
                  <div style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--gold)" }}>{formatIDR(rel.priceIDR)}</div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
      <style>{`
        @media (max-width: 900px) {
          .product-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .related-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 640px) {
          .related-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
