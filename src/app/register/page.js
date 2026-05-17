"use client";
import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { supabase } from "@/lib/supabase";

function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || "/";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [agreed, setAgreed] = useState(false);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirm) {
      setError("Passwords do not match");
      return;
    }
    setError("");
    setLoading(true);

    const { data, error: authError } = await supabase.auth.signUp({
      email,
      password,
    });

    if (authError) {
      setError(authError.message);
      setLoading(false);
      return;
    }

    if (data?.user) {
      await supabase.from("profiles").insert([{
        id: data.user.id,
        email,
        name,
        role: "public"
      }]);
    }

    setLoading(false);
    router.push(`/login?redirect=${redirect}`);
  };

  const inputStyle = {
    width: "100%", background: "var(--ink-2)", border: "1px solid var(--rule-strong)",
    borderRadius: 6, padding: "14px 16px", color: "var(--ivory)",
    fontFamily: "var(--sans)", fontSize: 15, outline: "none",
    transition: "border-color 200ms ease",
  };
  const labelStyle = {
    display: "block", fontFamily: "var(--mono)", fontSize: 10,
    letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--ivory-dim)", marginBottom: 10,
  };

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      padding: "120px 24px 80px", background: "var(--ink)",
    }}>
      <div style={{ width: "100%", maxWidth: 420 }}>
        <a href="/" style={{ display: "inline-block", marginBottom: 48, fontFamily: "var(--mono)", fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--ivory-dim)" }}>
          ← Semar Chamber &amp; Choir
        </a>

        <div className="eyebrow" style={{ marginBottom: 20 }}>Create Account</div>
        <h1 className="display" style={{ fontSize: "clamp(28px, 4vw, 44px)", margin: "0 0 40px", lineHeight: 1.1 }}>
          Join the<br />
          <span className="display-italic" style={{ color: "var(--gold)" }}>inner circle.</span>
        </h1>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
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
            <label style={labelStyle}>Full Name</label>
            <input
              type="text" required value={name} onChange={(e) => setName(e.target.value)}
              placeholder="Your full name" className="hoverable" style={inputStyle}
              onFocus={(e) => e.target.style.borderColor = "var(--gold)"}
              onBlur={(e) => e.target.style.borderColor = "var(--rule-strong)"}
            />
          </div>
          <div>
            <label style={labelStyle}>Email Address</label>
            <input
              type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
              placeholder="your@address.com" className="hoverable" style={inputStyle}
              onFocus={(e) => e.target.style.borderColor = "var(--gold)"}
              onBlur={(e) => e.target.style.borderColor = "var(--rule-strong)"}
            />
          </div>
          <div>
            <label style={labelStyle}>Password</label>
            <input
              type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••" className="hoverable" style={inputStyle}
              onFocus={(e) => e.target.style.borderColor = "var(--gold)"}
              onBlur={(e) => e.target.style.borderColor = "var(--rule-strong)"}
            />
          </div>
          <div>
            <label style={labelStyle}>Confirm Password</label>
            <input
              type="password" required value={confirm} onChange={(e) => setConfirm(e.target.value)}
              placeholder="••••••••" className="hoverable" style={inputStyle}
              onFocus={(e) => e.target.style.borderColor = "var(--gold)"}
              onBlur={(e) => e.target.style.borderColor = "var(--rule-strong)"}
            />
          </div>

          <label style={{ display: "flex", gap: 12, alignItems: "flex-start", cursor: "none" }} className="hoverable">
            <input
              type="checkbox" required checked={agreed} onChange={(e) => setAgreed(e.target.checked)}
              style={{ marginTop: 3, accentColor: "var(--burgundy)", flexShrink: 0 }}
            />
            <span style={{ fontFamily: "var(--sans)", fontSize: 13, color: "var(--ivory-dim)", lineHeight: 1.5 }}>
              I agree to the{" "}
              <a href="/terms" className="hoverable" style={{ color: "var(--gold)" }}>Terms of Use</a>
              {" "}and{" "}
              <a href="/privacy" className="hoverable" style={{ color: "var(--gold)" }}>Privacy Policy</a>
            </span>
          </label>

          <button type="submit" disabled={loading} className="btn btn-burgundy hoverable" style={{ marginTop: 8, justifyContent: "center", opacity: loading ? 0.7 : 1 }}>
            {loading ? "Creating Account…" : <>Create Account <span className="arrow">→</span></>}
          </button>
        </form>

        <div style={{ marginTop: 32 }}>
          <p style={{ fontFamily: "var(--sans)", fontSize: 14, color: "var(--ivory-dim)", margin: 0 }}>
            Already have an account?{" "}
            <a href={`/login?redirect=${redirect}`} className="hoverable" style={{ color: "var(--gold)" }}>
              Sign in
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <>
      <Nav />
      <Suspense fallback={<div style={{ minHeight: "100vh", background: "var(--ink)" }} />}>
        <RegisterForm />
      </Suspense>
      <Footer />
    </>
  );
}
