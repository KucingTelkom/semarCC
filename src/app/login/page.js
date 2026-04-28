"use client";
import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Nav    from "../components/Nav";
import Footer from "../components/Footer";
import { useAuth } from "../components/AuthContext";

/* ── Credential hint box (development only) ──────────────── */
function CredentialHint() {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ marginTop: 32 }}>
      <button
        type="button"
        onClick={() => setOpen(v => !v)}
        style={{
          background: "rgba(201,161,76,0.08)", border: "1px solid rgba(201,161,76,0.3)",
          borderRadius: 6, padding: "10px 14px", cursor: "pointer",
          width: "100%", textAlign: "left",
          display: "flex", justifyContent: "space-between", alignItems: "center",
          fontFamily: "var(--mono)", fontSize: 10, letterSpacing: "0.12em",
          textTransform: "uppercase", color: "var(--gold)",
          transition: "background 200ms ease",
        }}
      >
        <span>🔑 Demo Credentials</span>
        <span style={{ fontSize: 12 }}>{open ? "▲" : "▼"}</span>
      </button>

      {open && (
        <div style={{
          background: "rgba(201,161,76,0.05)", border: "1px solid rgba(201,161,76,0.2)",
          borderTop: "none", borderRadius: "0 0 6px 6px",
          padding: "16px 14px",
        }}>
          {/* Admin */}
          <div style={{ marginBottom: 14 }}>
            <div style={{
              fontFamily: "var(--mono)", fontSize: 9, letterSpacing: "0.16em",
              textTransform: "uppercase", color: "var(--gold)", marginBottom: 8,
            }}>Admin</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {[
                { email: "admin@semar.id",    pw: "SemarAdmin2026!" },
                { email: "curator@semar.id",  pw: "Kurator@SCC" },
              ].map(c => (
                <div key={c.email} style={{
                  fontFamily: "var(--mono)", fontSize: 10, color: "var(--ivory)",
                  background: "rgba(243,236,223,0.04)", borderRadius: 4,
                  padding: "6px 10px", lineHeight: 1.8,
                }}>
                  <span style={{ color: "var(--ivory-dim)" }}>email: </span>{c.email}<br />
                  <span style={{ color: "var(--ivory-dim)" }}>pass: </span>{c.pw}
                </div>
              ))}
            </div>
          </div>

          {/* Public */}
          <div>
            <div style={{
              fontFamily: "var(--mono)", fontSize: 9, letterSpacing: "0.16em",
              textTransform: "uppercase", color: "var(--ivory-dim)", marginBottom: 8,
            }}>Public / Member</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {[
                { email: "member@semar.id",  pw: "Member2026" },
                { email: "anya@violin.id",   pw: "Biola1234" },
                { email: "rizky@cello.com",  pw: "Cello5678" },
              ].map(c => (
                <div key={c.email} style={{
                  fontFamily: "var(--mono)", fontSize: 10, color: "var(--ivory)",
                  background: "rgba(243,236,223,0.04)", borderRadius: 4,
                  padding: "6px 10px", lineHeight: 1.8,
                }}>
                  <span style={{ color: "var(--ivory-dim)" }}>email: </span>{c.email}<br />
                  <span style={{ color: "var(--ivory-dim)" }}>pass: </span>{c.pw}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ── Login form ──────────────────────────────────────────── */
function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || "/";
  const { login } = useAuth();

  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [error,    setError]    = useState("");
  const [loading,  setLoading]  = useState(false);

  const contextMap = {
    "/collaborate":   "Sign in to continue to the Collaboration Portal",
    "/shop":          "Sign in to access the Boutique",
    "/shop/checkout": "Sign in to continue to checkout",
    "/admin":         "Sign in to access the Admin CMS",
  };
  const contextHeading = contextMap[redirect] || "Welcome back";

  const inputStyle = {
    width: "100%", background: "var(--ink-2)",
    border: "1px solid var(--rule-strong)",
    borderRadius: 6, padding: "14px 16px",
    color: "var(--ivory)", fontFamily: "var(--sans)",
    fontSize: 15, outline: "none",
    transition: "border-color 200ms ease",
    boxSizing: "border-box",
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = login(email, password);
    setLoading(false);

    if (!result.ok) {
      setError(result.error);
      return;
    }

    // Admin → redirect ke /admin, user biasa → redirect ke tujuan semula
    if (result.user.role === "admin") {
      router.push(redirect === "/" ? "/admin" : redirect);
    } else {
      router.push(redirect);
    }
  };

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      padding: "120px 24px 80px", background: "var(--ink)",
    }}>
      <div style={{ width: "100%", maxWidth: 440 }}>
        <a href="/" style={{
          display: "inline-block", marginBottom: 48,
          fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.18em",
          textTransform: "uppercase", color: "var(--ivory-dim)",
        }}>
          ← Semar Chamber &amp; Choir
        </a>

        <div className="eyebrow" style={{ marginBottom: 20 }}>Sign In</div>
        <h1 className="display" style={{ fontSize: "clamp(28px, 4vw, 44px)", margin: "0 0 40px", lineHeight: 1.1 }}>
          {contextHeading}
        </h1>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {/* Error alert */}
          {error && (
            <div style={{
              background: "rgba(180,30,50,0.15)", border: "1px solid rgba(180,30,50,0.4)",
              borderRadius: 6, padding: "12px 16px",
              fontFamily: "var(--sans)", fontSize: 13, color: "#f08090",
            }}>
              {error}
            </div>
          )}

          <div>
            <label style={{
              display: "block", fontFamily: "var(--mono)", fontSize: 10,
              letterSpacing: "0.16em", textTransform: "uppercase",
              color: "var(--ivory-dim)", marginBottom: 10,
            }}>
              Email address
            </label>
            <input
              id="login-email"
              type="email"
              required
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError(""); }}
              placeholder="your@address.com"
              className="hoverable"
              style={inputStyle}
              onFocus={(e) => (e.target.style.borderColor = "var(--gold)")}
              onBlur={(e)  => (e.target.style.borderColor = "var(--rule-strong)")}
            />
          </div>

          <div>
            <label style={{
              display: "block", fontFamily: "var(--mono)", fontSize: 10,
              letterSpacing: "0.16em", textTransform: "uppercase",
              color: "var(--ivory-dim)", marginBottom: 10,
            }}>
              Password
            </label>
            <input
              id="login-password"
              type="password"
              required
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(""); }}
              placeholder="••••••••"
              className="hoverable"
              style={inputStyle}
              onFocus={(e) => (e.target.style.borderColor = "var(--gold)")}
              onBlur={(e)  => (e.target.style.borderColor = "var(--rule-strong)")}
            />
          </div>

          <button
            type="submit"
            id="login-submit"
            disabled={loading}
            className="btn btn-burgundy hoverable"
            style={{ marginTop: 8, justifyContent: "center", opacity: loading ? 0.7 : 1 }}
          >
            {loading ? "Signing in…" : <>Sign In <span className="arrow">→</span></>}
          </button>
        </form>

        <div style={{ marginTop: 32, display: "flex", flexDirection: "column", gap: 14 }}>
          <p style={{ fontFamily: "var(--sans)", fontSize: 14, color: "var(--ivory-dim)", margin: 0 }}>
            Don&apos;t have an account?{" "}
            <a href={`/register?redirect=${redirect}`} className="hoverable" style={{ color: "var(--gold)" }}>
              Create one
            </a>
          </p>
          <a
            href="/"
            className="hoverable"
            style={{ fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.1em", color: "var(--ivory-dim)" }}
          >
            Continue browsing without signing in →
          </a>
        </div>

        {/* Hanya tampil di development */}
        <CredentialHint />
      </div>
    </div>
  );
}

/* ── Page ─────────────────────────────────────────────────── */
export default function LoginPage() {
  return (
    <>
      <Nav />
      <Suspense fallback={<div style={{ minHeight: "100vh", background: "var(--ink)" }} />}>
        <LoginForm />
      </Suspense>
      <Footer />
    </>
  );
}
