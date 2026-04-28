"use client";
import { Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Nav from "../../components/Nav";
import Footer from "../../components/Footer";
import { useCart } from "../../components/CartContext";

function SuccessInner() {
  const params = useSearchParams();
  const orderId = params.get("order_id");
  const status = (params.get("transaction_status") || params.get("status") || "success").toLowerCase();
  const { clear } = useCart();

  // If user landed here via the Midtrans `finish` redirect (not the Snap onSuccess
  // callback), the cart is still in localStorage. Clear it once on mount.
  useEffect(() => {
    clear();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const isPending = status === "pending";
  const isFailed = status === "deny" || status === "cancel" || status === "expire" || status === "failure";

  let heading, sub, eyebrow, accent;
  if (isFailed) {
    eyebrow = "Payment Not Completed";
    heading = <>Something <span className="display-italic" style={{ color: "var(--gold)" }}>went sideways.</span></>;
    sub = "Your payment did not go through. No charge was made. You can try again from your cart.";
    accent = "var(--burgundy-bright)";
  } else if (isPending) {
    eyebrow = "Awaiting Confirmation";
    heading = <>A <span className="display-italic" style={{ color: "var(--gold)" }}>quiet</span> moment.</>;
    sub = "Your payment is being processed. You will receive an email confirmation as soon as it clears (usually within minutes for virtual account / e-wallet).";
    accent = "var(--gold)";
  } else {
    eyebrow = "Order Received";
    heading = <>Thank <span className="display-italic" style={{ color: "var(--gold)" }}>you.</span></>;
    sub = "Your order has been confirmed. A receipt is on its way to your inbox. We'll ship within 2 business days; tracking will follow by email.";
    accent = "var(--gold)";
  }

  return (
    <section style={{ padding: "180px 0 160px", minHeight: "70vh" }}>
      <div className="container" style={{ maxWidth: 760 }}>
        <div className="eyebrow reveal" style={{ marginBottom: 20 }}>{eyebrow}</div>
        <h1 className="display reveal" style={{ fontSize: "clamp(56px, 9vw, 128px)", margin: "0 0 32px", lineHeight: 0.95 }}>
          {heading}
        </h1>
        <p className="reveal" style={{
          fontFamily: "var(--serif)", fontSize: "clamp(18px, 2vw, 24px)",
          lineHeight: 1.55, color: "var(--ivory-dim)",
          margin: "0 0 48px", maxWidth: 620,
        }}>
          {sub}
        </p>

        {orderId && (
          <div className="reveal" style={{
            display: "inline-flex", flexDirection: "column", gap: 6,
            padding: "20px 28px",
            border: "1px solid var(--rule)",
            borderLeft: `3px solid ${accent}`,
            borderRadius: 8,
            background: "var(--ink-2)",
            marginBottom: 48,
          }}>
            <div className="eyebrow">Order Reference</div>
            <div style={{ fontFamily: "var(--mono)", fontSize: 18, color: "var(--ivory)", letterSpacing: "0.04em" }}>
              {orderId}
            </div>
          </div>
        )}

        <div className="reveal" style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          {isFailed ? (
            <a href="/shop/cart" className="btn btn-burgundy hoverable">
              Try Again <span className="arrow">→</span>
            </a>
          ) : (
            <a href="/shop" className="btn btn-burgundy hoverable">
              Back to Boutique <span className="arrow">→</span>
            </a>
          )}
          <a href="/" className="btn btn-ghost hoverable">Return Home</a>
        </div>
      </div>
    </section>
  );
}

export default function SuccessPage() {
  return (
    <>
      <Nav />
      <Suspense fallback={<div style={{ minHeight: "60vh" }} />}>
        <SuccessInner />
      </Suspense>
      <Footer />
    </>
  );
}
