"use client";
import { useState } from "react";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { useCart } from "../components/CartContext";
import { products, formatIDR } from "./_data";

const categories = ["All", "Vinyl", "Print", "Apparel", "Accessories"];

function ProductCard({ product }) {
  const { addItem } = useCart();
  const [hover, setHover] = useState(false);
  const [added, setAdded] = useState(false);

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      slug: product.slug,
      name: product.name,
      priceIDR: product.priceIDR,
      category: product.category,
      color: product.color,
      qty: 1,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <a
      href={`/shop/${product.slug}`}
      className="hoverable"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: "block", textDecoration: "none",
        transition: "transform 200ms ease",
        transform: hover ? "translateY(-4px)" : "translateY(0)",
      }}
    >
      {/* Image placeholder + quick add overlay */}
      <div
        className="ph"
        data-label={product.category.toUpperCase()}
        style={{
          width: "100%", aspectRatio: "3/4",
          background: `linear-gradient(160deg, ${product.color} 0%, #0e0e12 100%)`,
          borderRadius: 8, marginBottom: 20,
          border: "1px solid var(--rule)",
          boxShadow: hover ? "0 20px 60px rgba(0,0,0,0.5)" : "0 4px 20px rgba(0,0,0,0.3)",
          transition: "box-shadow 220ms ease",
          overflow: "hidden", position: "relative",
        }}
      >
        {product.image && (
          <img src={product.image} alt={product.name} style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", top: 0, left: 0, zIndex: 1 }} />
        )}
        <button
          type="button"
          onClick={handleQuickAdd}
          className="hoverable"
          style={{
            position: "absolute", left: 14, right: 14, bottom: 14,
            zIndex: 2,
            padding: "12px 14px",
            background: added ? "var(--gold)" : "rgba(11,11,13,0.78)",
            color: added ? "var(--ink)" : "var(--ivory)",
            border: "1px solid " + (added ? "var(--gold)" : "var(--rule-strong)"),
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            borderRadius: 999,
            fontFamily: "var(--sans)", fontSize: 12, letterSpacing: "0.06em",
            fontWeight: 500, textTransform: "uppercase",
            opacity: hover || added ? 1 : 0,
            transform: hover || added ? "translateY(0)" : "translateY(8px)",
            transition: "opacity 220ms ease, transform 220ms ease, background 200ms ease, color 200ms ease",
          }}
        >
          {added ? "✓ Added" : "Quick Add"}
        </button>
      </div>

      <div className="eyebrow" style={{ marginBottom: 8 }}>{product.category}</div>
      <h3 className="display" style={{ fontSize: "clamp(18px, 2vw, 24px)", margin: "0 0 8px", lineHeight: 1.15 }}>
        {product.name}
      </h3>
      <div style={{ fontFamily: "var(--mono)", fontSize: 13, color: "var(--gold)", letterSpacing: "0.06em" }}>
        {formatIDR(product.priceIDR)}
      </div>
    </a>
  );
}

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All"
    ? products
    : products.filter(p => p.category === activeCategory);

  return (
    <>
      <Nav />

      {/* Hero */}
      <section style={{ padding: "160px 0 80px", borderBottom: "1px solid var(--rule)" }}>
        <div className="container">
          <div className="eyebrow reveal" style={{ marginBottom: 24 }}>The Orchestra Boutique</div>
          <h1 className="display reveal" style={{ fontSize: "clamp(56px, 9vw, 140px)", margin: 0, lineHeight: 0.95 }}>
            Objects from<br />
            <span className="display-italic" style={{ color: "var(--gold)" }}>the season.</span>
          </h1>
          <p className="reveal" style={{
            fontFamily: "var(--sans)", fontSize: 16, lineHeight: 1.7,
            color: "var(--ivory-dim)", maxWidth: 560, margin: "32px 0 0",
          }}>
            Merchandise drawn from the artistic identity of each program — vinyl pressings,
            limited-edition print, and objects made to last well past the final note.
          </p>
        </div>
      </section>

      {/* Filter + Grid */}
      <section style={{ padding: "80px 0 140px" }}>
        <div className="container">
          {/* Category chips */}
          <div className="reveal" style={{
            display: "flex", gap: 8, marginBottom: 64, flexWrap: "wrap",
            alignItems: "center", justifyContent: "space-between",
          }}>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  className="hoverable"
                  onClick={() => setActiveCategory(cat)}
                  style={{
                    padding: "8px 18px",
                    background: activeCategory === cat ? "var(--ivory)" : "transparent",
                    color: activeCategory === cat ? "var(--ink)" : "var(--ivory)",
                    border: "1px solid var(--rule-strong)",
                    borderRadius: 999, fontSize: 11,
                    letterSpacing: "0.1em", fontFamily: "var(--mono)", textTransform: "uppercase",
                    transition: "all 200ms ease",
                  }}
                >{cat}</button>
              ))}
            </div>
            <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--ivory-dim)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
              {filtered.length} item{filtered.length === 1 ? "" : "s"}
            </div>
          </div>

          {/* Grid */}
          <div className="shop-grid" style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: 48,
          }}>
            {filtered.map((product) => (
              <div key={product.slug} className="reveal">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <style>{`
        @media (max-width: 640px) {
          .shop-grid { grid-template-columns: 1fr 1fr !important; gap: 24px !important; }
        }
      `}</style>
    </>
  );
}
