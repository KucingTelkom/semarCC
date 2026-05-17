"use client";
import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Nav    from "../components/Nav";
import Footer from "../components/Footer";
import { useAuth } from "../components/AuthContext";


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

    const result = await login(email, password);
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
