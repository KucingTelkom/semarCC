"use client";
import { useState } from "react";
import { initInquiries, initPrograms, initShop, initMusicians, initGallery, formatIDR } from "../_data";
import { Badge, Btn } from "../_ui";

/* ── Stat card ── */
function StatCard({ label, value, sub, accent, icon, trend }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        padding: "28px 26px", background: "var(--ink-2)",
        border: `1px solid ${hov ? "rgba(201,161,76,0.3)" : "var(--rule)"}`,
        borderRadius: 12, transition: "border-color 220ms ease, transform 220ms ease",
        transform: hov ? "translateY(-2px)" : "translateY(0)",
        cursor: "default",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
        <div style={{ fontFamily: "var(--mono)", fontSize: 9, letterSpacing: "0.16em", textTransform: "uppercase", color: "rgba(243,236,223,0.45)" }}>
          {label}
        </div>
        {icon && (
          <span style={{ fontSize: 16, opacity: 0.5 }}>{icon}</span>
        )}
      </div>
      <div style={{ fontFamily: "var(--serif)", fontSize: 52, lineHeight: 1, color: accent || "var(--ivory)", marginBottom: 10 }}>
        {value}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {sub && <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "rgba(243,236,223,0.4)", letterSpacing: "0.04em" }}>{sub}</div>}
        {trend && (
          <span style={{ fontFamily: "var(--mono)", fontSize: 9, color: trend > 0 ? "#6acf7a" : "#e07070", letterSpacing: "0.06em" }}>
            {trend > 0 ? "↑" : "↓"} {Math.abs(trend)}%
          </span>
        )}
      </div>
    </div>
  );
}

/* ── Mini activity row ── */
function ActivityRow({ inq }) {
  return (
    <div style={{
      padding: "14px 24px", borderBottom: "1px solid var(--rule)",
      display: "flex", alignItems: "center", gap: 16,
      transition: "background 150ms",
    }}
      onMouseEnter={e => e.currentTarget.style.background = "rgba(243,236,223,0.025)"}
      onMouseLeave={e => e.currentTarget.style.background = "transparent"}
    >
      <div style={{
        width: 36, height: 36, borderRadius: "50%",
        background: "rgba(201,161,76,0.12)", border: "1px solid rgba(201,161,76,0.25)",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "var(--serif)", fontSize: 14, color: "var(--gold)", flexShrink: 0,
      }}>
        {inq.name.slice(0, 1)}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: "var(--sans)", fontSize: 13, color: "var(--ivory)", marginBottom: 2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
          {inq.name}
        </div>
        <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "rgba(243,236,223,0.45)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
          {inq.subject}
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4, flexShrink: 0 }}>
        <Badge status={inq.status} />
        <div style={{ fontFamily: "var(--mono)", fontSize: 9, color: "rgba(243,236,223,0.3)" }}>{inq.date}</div>
      </div>
    </div>
  );
}

export default function DashboardView() {
  const newInquiries = initInquiries.filter(i => i.status === "New").length;
  const upcoming     = initPrograms.filter(p => p.status === "Upcoming").length;
  const nextProgram  = initPrograms.find(p => p.status === "Upcoming");
  const shopActive   = initShop.filter(s => s.status === "Active").length;
  const soldOut      = initShop.filter(s => s.stock === 0).length;
  const totalInvValue = initShop.reduce((sum, s) => sum + s.priceIDR * s.stock, 0);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning." : hour < 18 ? "Good afternoon." : "Good evening.";

  /* quick navigation shortcut labels */
  const quickLinks = [
    { label: "New Inquiry", desc: "Log an incoming request", view: "inquiries", icon: "✉" },
    { label: "Add Program", desc: "Schedule a new program", view: "programs", icon: "♩" },
    { label: "Add Product", desc: "List a shop item", view: "shop", icon: "⊙" },
  ];

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: 44 }}>
        <div style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(243,236,223,0.45)", marginBottom: 10 }}>
          Overview · Season 2026
        </div>
        <div style={{ fontFamily: "var(--serif)", fontSize: 44, color: "var(--ivory)", marginBottom: 6 }}>{greeting}</div>
        <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "rgba(243,236,223,0.4)", letterSpacing: "0.06em" }}>
          {new Date().toLocaleDateString("en-GB", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
        </div>
      </div>

      {/* Stats grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 40 }}>
        <StatCard
          label="New Inquiries"     icon="✉"
          value={newInquiries}
          sub={`${initInquiries.length} total inquiries`}
          accent="var(--gold)"
        />
        <StatCard
          label="Upcoming Programs" icon="♩"
          value={upcoming}
          sub={nextProgram ? `Next: ${nextProgram.date}` : "No upcoming programs"}
        />
        <StatCard
          label="Shop Products"     icon="⊙"
          value={shopActive}
          sub={soldOut > 0 ? `${soldOut} sold out` : "All in stock"}
          accent={soldOut > 0 ? "#d4748a" : "var(--ivory)"}
        />
        <StatCard
          label="Musicians"         icon="◎"
          value={initMusicians.length}
          sub={`${initGallery.length} gallery items`}
        />
      </div>

      {/* Inventory value banner */}
      <div style={{
        background: "linear-gradient(120deg, rgba(201,161,76,0.08) 0%, rgba(201,161,76,0.03) 100%)",
        border: "1px solid rgba(201,161,76,0.2)", borderRadius: 10,
        padding: "20px 28px", marginBottom: 32,
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div>
          <div style={{ fontFamily: "var(--mono)", fontSize: 9, letterSpacing: "0.16em", textTransform: "uppercase", color: "rgba(243,236,223,0.45)", marginBottom: 6 }}>
            Total Inventory Value (retail)
          </div>
          <div style={{ fontFamily: "var(--serif)", fontSize: 28, color: "var(--gold)" }}>
            {formatIDR(totalInvValue)}
          </div>
        </div>
        <div style={{ display: "flex", gap: 24 }}>
          {[
            ["Active", shopActive, "#6acf7a"],
            ["Sold Out", soldOut, "#e07070"],
            ["Total SKUs", initShop.length, "var(--ivory)"],
          ].map(([l, v, c]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "var(--mono)", fontSize: 9, color: "rgba(243,236,223,0.4)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>{l}</div>
              <div style={{ fontFamily: "var(--serif)", fontSize: 28, color: c }}>{v}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Two-column bottom */}
      <div style={{ display: "grid", gridTemplateColumns: "1.45fr 1fr", gap: 24 }}>

        {/* Recent inquiries */}
        <div style={{ background: "var(--ink-2)", border: "1px solid var(--rule)", borderRadius: 10, overflow: "hidden" }}>
          <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--rule)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--ivory)" }}>
              Recent Inquiries
            </div>
            {newInquiries > 0 && (
              <span style={{ background: "rgba(201,161,76,0.18)", border: "1px solid rgba(201,161,76,0.35)", color: "var(--gold)", borderRadius: 999, padding: "2px 8px", fontFamily: "var(--mono)", fontSize: 9, letterSpacing: "0.1em" }}>
                {newInquiries} new
              </span>
            )}
          </div>
          {initInquiries.slice(0, 5).map(inq => (
            <ActivityRow key={inq.id} inq={inq} />
          ))}
          <div style={{ padding: "14px 24px" }}>
            <div style={{ fontFamily: "var(--mono)", fontSize: 9, color: "rgba(243,236,223,0.35)", letterSpacing: "0.08em" }}>
              Click "Inquiries" in the sidebar to manage all →
            </div>
          </div>
        </div>

        {/* Right column: Upcoming + Quick actions */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>

          {/* Upcoming programs */}
          <div style={{ background: "var(--ink-2)", border: "1px solid var(--rule)", borderRadius: 10, overflow: "hidden" }}>
            <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--rule)" }}>
              <div style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--ivory)" }}>
                Upcoming Programs
              </div>
            </div>
            {initPrograms.filter(p => p.status === "Upcoming").map(p => (
              <div key={p.id} style={{ padding: "16px 24px", borderBottom: "1px solid var(--rule)", display: "flex", justifyContent: "space-between", alignItems: "center", transition: "background 150ms" }}
                onMouseEnter={e => e.currentTarget.style.background = "rgba(243,236,223,0.025)"}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                <div>
                  <div style={{ fontFamily: "var(--serif)", fontSize: 15, marginBottom: 3, color: "var(--ivory)" }}>{p.title}</div>
                  <div style={{ fontFamily: "var(--mono)", fontSize: 10, color: "rgba(243,236,223,0.45)" }}>{p.date} · {p.type}</div>
                </div>
                <Badge status={p.status} />
              </div>
            ))}
            {initPrograms.filter(p => p.status === "Upcoming").length === 0 && (
              <div style={{ padding: "28px 24px", fontFamily: "var(--mono)", fontSize: 11, color: "rgba(243,236,223,0.35)", textAlign: "center" }}>
                No upcoming programs scheduled.
              </div>
            )}
          </div>

          {/* Quick actions */}
          <div style={{ background: "var(--ink-2)", border: "1px solid var(--rule)", borderRadius: 10, overflow: "hidden" }}>
            <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--rule)" }}>
              <div style={{ fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--ivory)" }}>
                Quick Actions
              </div>
            </div>
            <div style={{ padding: "16px 16px" }}>
              {quickLinks.map(q => (
                <button key={q.view} style={{
                  width: "100%", background: "transparent", border: "1px solid rgba(243,236,223,0.1)",
                  borderRadius: 8, padding: "14px 16px", cursor: "pointer", textAlign: "left",
                  display: "flex", alignItems: "center", gap: 14, marginBottom: 8,
                  transition: "all 160ms ease",
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = "rgba(201,161,76,0.06)"; e.currentTarget.style.borderColor = "rgba(201,161,76,0.3)"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "rgba(243,236,223,0.1)"; }}
                >
                  <span style={{ fontSize: 16, opacity: 0.7 }}>{q.icon}</span>
                  <div>
                    <div style={{ fontFamily: "var(--sans)", fontSize: 13, color: "var(--ivory)", marginBottom: 2 }}>{q.label}</div>
                    <div style={{ fontFamily: "var(--mono)", fontSize: 9, color: "rgba(243,236,223,0.4)", letterSpacing: "0.06em" }}>{q.desc}</div>
                  </div>
                  <span style={{ marginLeft: "auto", color: "rgba(243,236,223,0.3)", fontSize: 12 }}>→</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
