"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../components/AuthContext";

import DashboardView    from "./views/DashboardView";
import InquiriesView    from "./views/InquiriesView";
import ProgramsView     from "./views/ProgramsView";
import MusiciansView    from "./views/MusiciansView";
import GalleryView      from "./views/GalleryView";
import TestimonialsView from "./views/TestimonialsView";
import TimelineView     from "./views/TimelineView";
import ShopView         from "./views/ShopView";

/* ── Sidebar navigation — mirrors public site sections ── */
const NAV = [
  { id: "dashboard",    label: "Dashboard",    icon: "◈", group: null },
  { id: "inquiries",    label: "Inquiries",    icon: "✉", group: "Content", badge: 2 },
  { id: "programs",     label: "Programs",     icon: "♩", group: "Content" },
  { id: "musicians",    label: "Musicians",    icon: "◎", group: "Content" },
  { id: "gallery",      label: "Gallery",      icon: "⊞", group: "Content" },
  { id: "testimonials", label: "Testimonials", icon: "❝", group: "Content" },
  { id: "timeline",     label: "Timeline",     icon: "◷", group: "Content" },
  { id: "shop",         label: "Shop",         icon: "⊙", group: "Commerce" },
];

/* ── Sidebar nav button ── */
function NavBtn({ item, active, onClick }) {
  const [hov, setHov] = useState(false);
  return (
    <button
      onClick={() => onClick(item.id)}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      title={item.label}
      style={{
        width: "100%", display: "flex", alignItems: "center", gap: 10,
        padding: "10px 14px",
        background: active
          ? "rgba(201,161,76,0.1)"
          : hov
          ? "rgba(243,236,223,0.04)"
          : "transparent",
        border: "none",
        borderLeft: active ? "2px solid var(--gold)" : "2px solid transparent",
        borderRadius: "0 8px 8px 0",
        cursor: "pointer",
        color: active ? "var(--gold)" : hov ? "var(--ivory)" : "rgba(243,236,223,0.55)",
        fontFamily: "var(--sans)", fontSize: 13,
        transition: "all 160ms ease", textAlign: "left",
        marginBottom: 2,
      }}
    >
      <span style={{ fontSize: 14, flexShrink: 0, opacity: active ? 1 : 0.7 }}>{item.icon}</span>
      <span style={{ flex: 1, letterSpacing: "0.01em" }}>{item.label}</span>
      {item.badge && (
        <span style={{
          background: "var(--gold)", color: "var(--ink)",
          borderRadius: 999, padding: "1px 6px",
          fontSize: 9, fontFamily: "var(--mono)", fontWeight: 600,
          letterSpacing: "0.04em",
        }}>{item.badge}</span>
      )}
    </button>
  );
}

/* ── Group label in sidebar ── */
function NavGroupLabel({ label }) {
  return (
    <div style={{
      padding: "8px 20px 6px",
      fontFamily: "var(--mono)", fontSize: 8,
      letterSpacing: "0.2em", textTransform: "uppercase",
      color: "rgba(243,236,223,0.22)",
    }}>{label}</div>
  );
}

/* ── Loading screen ── */
function Loading() {
  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      background: "var(--ink)", flexDirection: "column", gap: 16,
    }}>
      <div style={{
        width: 40, height: 40, border: "1px solid rgba(201,161,76,0.3)",
        borderTopColor: "var(--gold)", borderRadius: "50%",
        animation: "spin 0.8s linear infinite",
      }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <div style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.16em", textTransform: "uppercase", color: "rgba(243,236,223,0.35)" }}>
        Verifying access…
      </div>
    </div>
  );
}

/* ── Main admin layout ── */
export default function AdminDashboard() {
  const [activeView, setActiveView] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false); // for mobile
  const { user, hydrated, logout, isAdmin } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!hydrated) return;
    if (!user || !isAdmin) router.replace("/login?redirect=/admin");
  }, [hydrated, user, isAdmin, router]);

  if (!hydrated || !user || !isAdmin) return <Loading />;

  const initials = user.avatar || user.name?.slice(0, 2).toUpperCase() || "AD";

  const renderView = () => {
    switch (activeView) {
      case "dashboard":    return <DashboardView />;
      case "inquiries":    return <InquiriesView />;
      case "programs":     return <ProgramsView />;
      case "musicians":    return <MusiciansView />;
      case "gallery":      return <GalleryView />;
      case "testimonials": return <TestimonialsView />;
      case "timeline":     return <TimelineView />;
      case "shop":         return <ShopView />;
      default:             return <DashboardView />;
    }
  };

  const handleNav = (id) => {
    setActiveView(id);
    setSidebarOpen(false); // close mobile sidebar on navigation
  };

  const contentNavItems = NAV.filter(n => n.group === "Content");
  const commerceNavItems = NAV.filter(n => n.group === "Commerce");
  const currentLabel = NAV.find(n => n.id === activeView)?.label || "Dashboard";

  return (
    <>
      <style>{`
        @keyframes sidebar-in {
          from { transform: translateX(-100%); opacity: 0; }
          to   { transform: translateX(0);    opacity: 1; }
        }
        @keyframes main-fade {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div style={{ display: "flex", minHeight: "100vh", background: "var(--ink)", color: "var(--ivory)" }}>

        {/* ── Sidebar ── */}
        <aside style={{
          width: 236, background: "#0e0e12",
          borderRight: "1px solid rgba(243,236,223,0.08)",
          display: "flex", flexDirection: "column", flexShrink: 0,
          position: "sticky", top: 0, height: "100vh", zIndex: 100,
        }}>
          {/* Logo area */}
          <div style={{ padding: "28px 20px 22px", borderBottom: "1px solid rgba(243,236,223,0.07)" }}>
            <div style={{ fontFamily: "var(--serif)", fontSize: 20, color: "var(--ivory)", letterSpacing: "-0.02em", marginBottom: 4 }}>
              Semar
            </div>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 6,
              background: "rgba(201,161,76,0.1)", border: "1px solid rgba(201,161,76,0.22)",
              borderRadius: 999, padding: "3px 10px",
            }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--gold)", display: "block" }} />
              <span style={{ fontFamily: "var(--mono)", fontSize: 8, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--gold)" }}>
                Admin CMS
              </span>
            </div>
          </div>

          {/* Nav items */}
          <nav style={{ flex: 1, padding: "14px 0", overflowY: "auto" }}>
            {/* Dashboard standalone */}
            <div style={{ padding: "0 8px 8px" }}>
              <NavBtn
                item={NAV[0]}
                active={activeView === "dashboard"}
                onClick={handleNav}
              />
            </div>

            {/* Rule */}
            <div style={{ height: 1, background: "rgba(243,236,223,0.06)", margin: "4px 16px 12px" }} />

            {/* Content group */}
            <NavGroupLabel label="Content" />
            <div style={{ padding: "0 8px 12px" }}>
              {contentNavItems.map(item => (
                <NavBtn key={item.id} item={item} active={activeView === item.id} onClick={handleNav} />
              ))}
            </div>

            {/* Rule */}
            <div style={{ height: 1, background: "rgba(243,236,223,0.06)", margin: "4px 16px 12px" }} />

            {/* Commerce group */}
            <NavGroupLabel label="Commerce" />
            <div style={{ padding: "0 8px 12px" }}>
              {commerceNavItems.map(item => (
                <NavBtn key={item.id} item={item} active={activeView === item.id} onClick={handleNav} />
              ))}
            </div>
          </nav>

          {/* ── View public site link ── */}
          <div style={{ padding: "0 8px 8px" }}>
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex", alignItems: "center", gap: 10,
                padding: "9px 14px", borderRadius: 8,
                fontFamily: "var(--sans)", fontSize: 12,
                color: "rgba(243,236,223,0.45)",
                textDecoration: "none", transition: "color 160ms ease, background 160ms ease",
                border: "1px solid rgba(243,236,223,0.08)", margin: "0 0 8px",
              }}
              onMouseEnter={e => { e.currentTarget.style.color = "var(--ivory)"; e.currentTarget.style.background = "rgba(243,236,223,0.04)"; }}
              onMouseLeave={e => { e.currentTarget.style.color = "rgba(243,236,223,0.45)"; e.currentTarget.style.background = "transparent"; }}
            >
              <span style={{ fontSize: 11 }}>↗</span>
              View public site
            </a>
          </div>

          {/* User + Sign Out */}
          <div style={{ padding: "16px 16px 20px", borderTop: "1px solid rgba(243,236,223,0.07)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <div style={{
                width: 36, height: 36, borderRadius: "50%",
                background: "rgba(201,161,76,0.12)", border: "1px solid rgba(201,161,76,0.3)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "var(--mono)", fontSize: 11, color: "var(--gold)", flexShrink: 0,
                fontWeight: 600,
              }}>{initials}</div>
              <div style={{ overflow: "hidden", flex: 1 }}>
                <div style={{ fontFamily: "var(--sans)", fontSize: 13, color: "var(--ivory)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {user.name}
                </div>
                <div style={{ fontFamily: "var(--mono)", fontSize: 9, color: "rgba(243,236,223,0.4)", marginTop: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", letterSpacing: "0.04em" }}>
                  {user.email}
                </div>
              </div>
            </div>
            <button
              onClick={() => { logout(); router.push("/"); }}
              style={{
                width: "100%", background: "transparent",
                border: "1px solid rgba(243,236,223,0.12)", borderRadius: 8,
                color: "rgba(243,236,223,0.45)", fontFamily: "var(--mono)",
                fontSize: 9, letterSpacing: "0.1em", textTransform: "uppercase",
                padding: "9px 0", cursor: "pointer", transition: "all 180ms ease",
                display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
              }}
              onMouseEnter={e => { e.currentTarget.style.color = "#e07070"; e.currentTarget.style.borderColor = "rgba(224,112,112,0.35)"; e.currentTarget.style.background = "rgba(224,112,112,0.06)"; }}
              onMouseLeave={e => { e.currentTarget.style.color = "rgba(243,236,223,0.45)"; e.currentTarget.style.borderColor = "rgba(243,236,223,0.12)"; e.currentTarget.style.background = "transparent"; }}
            >
              <span>←</span> Sign Out
            </button>
          </div>
        </aside>

        {/* ── Main content ── */}
        <main style={{ flex: 1, overflow: "auto", minWidth: 0 }}>
          {/* Top bar */}
          <div style={{
            position: "sticky", top: 0, zIndex: 50,
            background: "rgba(11,11,13,0.9)", backdropFilter: "blur(16px)",
            borderBottom: "1px solid rgba(243,236,223,0.07)",
            padding: "0 52px",
            display: "flex", alignItems: "center", justifyContent: "space-between",
            height: 56,
          }}>
            {/* Breadcrumb */}
            <div style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(243,236,223,0.45)", display: "flex", alignItems: "center", gap: 8 }}>
              <span>Admin</span>
              <span style={{ opacity: 0.35 }}>·</span>
              <span style={{ color: "var(--ivory)" }}>{currentLabel}</span>
            </div>

            {/* Right: date + quick profile */}
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ fontFamily: "var(--mono)", fontSize: 9, color: "rgba(243,236,223,0.3)", letterSpacing: "0.08em", display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#6acf7a", display: "inline-block" }} />
                Live
              </div>
              <div style={{ fontFamily: "var(--mono)", fontSize: 9, color: "rgba(243,236,223,0.3)", letterSpacing: "0.06em" }}>
                {new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}
              </div>
            </div>
          </div>

          {/* Page content */}
          <div
            key={activeView}
            style={{
              padding: "44px 52px 100px",
              animation: "main-fade 240ms ease",
            }}
          >
            {renderView()}
          </div>
        </main>
      </div>
    </>
  );
}
