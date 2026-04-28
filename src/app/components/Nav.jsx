"use client";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Wordmark from "./Wordmark";
import { MenuIcon, CloseIcon, BagIcon } from "./icons";
import { useCart } from "./CartContext";
import { useAuth } from "./AuthContext";

const links = [
  ["Program Library", "/#programs"],
  ["The Player",      "/#musicians"],
  ["Profile",         "/#about"],
  ["Galeri",          "/#gallery"],
  ["Shop",            "/shop"],
];

/* ── small inline SVG icons for dropdown ─────────────────────────── */
function UserIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
    </svg>
  );
}
function SignOutIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  );
}

export default function Nav() {
  const [scrolled, setScrolled]       = useState(false);
  const [menuOpen, setMenuOpen]       = useState(false);
  const [dropOpen, setDropOpen]       = useState(false);
  const { count }                     = useCart();
  const { user, logout, hydrated }    = useAuth();
  const router                        = useRouter();
  const dropRef                       = useRef(null);

  /* scroll shadow */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* lock body scroll when mobile menu is open */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  /* close dropdown when clicking outside */
  useEffect(() => {
    if (!dropOpen) return;
    const handler = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) {
        setDropOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [dropOpen]);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    setDropOpen(false);
    router.push("/");
  };

  /* Capitalize first char */
  const displayName = user?.name
    ? user.name.charAt(0).toUpperCase() + user.name.slice(1)
    : null;
  const initial = displayName?.charAt(0) ?? "?";

  return (
    <>
      <header style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: scrolled ? "14px 0" : "22px 0",
        background: scrolled ? "rgba(11,11,13,0.7)" : "transparent",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(14px)" : "none",
        borderBottom: scrolled ? "1px solid var(--rule)" : "1px solid transparent",
        transition: "all 320ms ease",
      }}>
        <div className="container-wide" style={{
          display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16,
        }}>
          {/* ── Logo ──────────────────────────────────────────────── */}
          <a href="/" style={{ display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
            <Wordmark />
          </a>

          {/* ── Nav Links (desktop) ───────────────────────────────── */}
          <nav style={{ display: "flex", gap: 6 }} className="nav-links">
            {links.map(([label, href]) => (
              <a key={href} href={href} className="hoverable" style={{
                padding: "10px 14px", fontSize: 13, letterSpacing: "0.04em",
                color: "var(--ivory)", opacity: 0.85,
              }}>
                {label}
              </a>
            ))}
          </nav>

          {/* ── Actions ───────────────────────────────────────────── */}
          <div className="nav-actions" style={{ display: "flex", alignItems: "center", gap: 10 }}>

            {/* Cart icon */}
            <a
              href="/shop/cart"
              id="nav-cart-btn"
              aria-label={`Cart (${count} items)`}
              className="hoverable"
              style={{
                position: "relative", width: 40, height: 40,
                display: "inline-flex", alignItems: "center", justifyContent: "center",
                border: "1px solid var(--rule-strong)", borderRadius: 999,
                color: "var(--ivory)",
                transition: "background 200ms ease, color 200ms ease, border-color 200ms ease",
              }}
            >
              <BagIcon />
              {count > 0 && (
                <span style={{
                  position: "absolute", top: -4, right: -4,
                  minWidth: 18, height: 18, padding: "0 5px",
                  background: "var(--gold)", color: "var(--ink)",
                  borderRadius: 999,
                  fontFamily: "var(--mono)", fontSize: 10, fontWeight: 500,
                  display: "inline-flex", alignItems: "center", justifyContent: "center",
                  letterSpacing: 0,
                }}>
                  {count}
                </span>
              )}
            </a>

            {/* Vertical separator (desktop) */}
            <div className="nav-divider" />

            {/* ── Auth area ─────────────────────────────────────── */}
            {!hydrated ? (
              /* Skeleton placeholder — prevents layout jump */
              <div className="nav-auth-placeholder" aria-hidden />
            ) : user ? (
              /* ── Logged-in: avatar chip + dropdown ─────────── */
              <div className="nav-dropdown-wrap" ref={dropRef}>
                <button
                  id="nav-user-chip"
                  aria-label="User menu"
                  aria-expanded={dropOpen}
                  className="nav-user-chip hoverable"
                  onClick={() => setDropOpen((v) => !v)}
                  style={{ background: "none", border: "1px solid var(--rule-strong)" }}
                >
                  <span className="nav-avatar">{initial}</span>
                  <span className="nav-username">{displayName}</span>
                  {/* Chevron */}
                  <svg
                    width="10" height="10" viewBox="0 0 24 24"
                    fill="none" stroke="currentColor" strokeWidth="2"
                    style={{
                      marginLeft: 2, opacity: 0.5, flexShrink: 0,
                      transform: dropOpen ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 200ms ease",
                    }}
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>

                {dropOpen && (
                  <div className="nav-dropdown" role="menu">
                    {/* Profile header */}
                    <div style={{
                      padding: "10px 12px 8px",
                      borderBottom: "1px solid var(--rule)",
                      marginBottom: 4,
                    }}>
                      <div style={{
                        fontFamily: "var(--mono)", fontSize: 11,
                        letterSpacing: "0.06em", color: "var(--ivory-dim)",
                        marginBottom: 2, textTransform: "uppercase",
                      }}>
                        Signed in as
                      </div>
                      <div style={{
                        fontFamily: "var(--sans)", fontSize: 13,
                        color: "var(--ivory)", fontWeight: 500,
                        overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                      }}>
                        {displayName}
                      </div>
                    </div>

                    <a
                      href="/shop/cart"
                      className="nav-dropdown-item hoverable"
                      role="menuitem"
                      onClick={() => setDropOpen(false)}
                    >
                      <BagIcon />
                      Cart
                      {count > 0 && (
                        <span style={{
                          marginLeft: "auto",
                          background: "var(--gold)", color: "var(--ink)",
                          fontFamily: "var(--mono)", fontSize: 10, fontWeight: 600,
                          borderRadius: 999, padding: "2px 7px",
                        }}>
                          {count}
                        </span>
                      )}
                    </a>

                    <div className="nav-dropdown-divider" />

                    <button
                      id="nav-signout-btn"
                      className="nav-dropdown-item danger hoverable"
                      role="menuitem"
                      onClick={handleLogout}
                    >
                      <SignOutIcon />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              /* ── Logged-out: Sign In + Register ─────────────── */
              <div className="nav-auth-desktop">
                <a
                  id="nav-signin-btn"
                  href="/login"
                  className="btn btn-ghost nav-btn-sm hoverable"
                >
                  Sign In
                </a>
                <a
                  id="nav-register-btn"
                  href="/register"
                  className="btn btn-ghost nav-btn-sm hoverable"
                >
                  Register
                </a>
              </div>
            )}

            {/* ── Primary CTA ─────────────────────────────────── */}
            <a
              id="nav-cta-btn"
              href="/login?redirect=/collaborate"
              className="btn btn-burgundy hoverable"
              style={{ padding: "10px 18px", fontSize: 12, letterSpacing: "0.06em" }}
            >
              Begin a Collaboration
              <span className="arrow">→</span>
            </a>

            {/* ── Mobile menu toggle ───────────────────────────── */}
            <button
              className="mobile-menu-btn hoverable"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile menu overlay ───────────────────────────────────── */}
      {menuOpen && (
        <div className="mobile-menu-overlay">
          <button
            className="mobile-menu-close hoverable"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <CloseIcon />
          </button>

          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}

          {/* Cart in mobile menu */}
          <a href="/shop/cart" onClick={() => setMenuOpen(false)}>
            Cart{count > 0 ? ` (${count})` : ""}
          </a>

          <div style={{ marginTop: 32, display: "flex", flexDirection: "column", gap: 12, width: "100%", maxWidth: 320 }}>
            <a
              href="/login?redirect=/collaborate"
              className="btn btn-burgundy hoverable"
              onClick={() => setMenuOpen(false)}
              style={{ justifyContent: "center" }}
            >
              Begin a Collaboration <span className="arrow">→</span>
            </a>

            {hydrated && (
              user ? (
                /* Logged-in mobile */
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <div style={{
                    display: "flex", alignItems: "center", gap: 10,
                    padding: "10px 16px",
                    border: "1px solid var(--rule-strong)", borderRadius: 999,
                  }}>
                    <span className="nav-avatar">{initial}</span>
                    <span style={{
                      fontFamily: "var(--mono)", fontSize: 12,
                      color: "var(--ivory-dim)", overflow: "hidden",
                      textOverflow: "ellipsis", whiteSpace: "nowrap",
                    }}>
                      {displayName}
                    </span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="btn btn-ghost hoverable"
                    style={{ justifyContent: "center", padding: "10px 16px", fontSize: 12 }}
                  >
                    <SignOutIcon /> Sign Out
                  </button>
                </div>
              ) : (
                /* Logged-out mobile */
                <div style={{ display: "flex", gap: 10 }}>
                  <a
                    href="/login"
                    className="btn btn-ghost hoverable"
                    onClick={() => setMenuOpen(false)}
                    style={{ flex: 1, justifyContent: "center", padding: "10px 16px", fontSize: 12 }}
                  >
                    Sign In
                  </a>
                  <a
                    href="/register"
                    className="btn btn-ghost hoverable"
                    onClick={() => setMenuOpen(false)}
                    style={{ flex: 1, justifyContent: "center", padding: "10px 16px", fontSize: 12 }}
                  >
                    Register
                  </a>
                </div>
              )
            )}
          </div>
        </div>
      )}
    </>
  );
}
