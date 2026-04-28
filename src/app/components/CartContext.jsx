"use client";
import { createContext, useContext, useEffect, useMemo, useReducer, useState } from "react";

const STORAGE_KEY = "semar.cart.v1";
const CartCtx = createContext(null);

function reducer(state, action) {
  switch (action.type) {
    case "init":
      return action.items;
    case "add": {
      const { slug, name, priceIDR, category, color, qty } = action.item;
      const existing = state.find((i) => i.slug === slug);
      if (existing) {
        return state.map((i) =>
          i.slug === slug ? { ...i, qty: i.qty + qty } : i
        );
      }
      return [...state, { slug, name, priceIDR, category, color, qty }];
    }
    case "setQty":
      return state
        .map((i) =>
          i.slug === action.slug ? { ...i, qty: Math.max(0, action.qty) } : i
        )
        .filter((i) => i.qty > 0);
    case "remove":
      return state.filter((i) => i.slug !== action.slug);
    case "clear":
      return [];
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, []);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          dispatch({ type: "init", items: parsed });
        }
      }
    } catch {}
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isHydrated) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      } catch {}
    }
  }, [items, isHydrated]);

  const value = useMemo(() => {
    const count = items.reduce((n, i) => n + i.qty, 0);
    const subtotal = items.reduce((n, i) => n + i.priceIDR * i.qty, 0);
    return {
      items,
      count,
      subtotal,
      isHydrated,
      addItem: (item) => dispatch({ type: "add", item }),
      setQty: (slug, qty) => dispatch({ type: "setQty", slug, qty }),
      removeItem: (slug) => dispatch({ type: "remove", slug }),
      clear: () => dispatch({ type: "clear" }),
    };
  }, [items, isHydrated]);

  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>;
}

export function useCart() {
  const ctx = useContext(CartCtx);
  if (!ctx) {
    return {
      items: [],
      count: 0,
      subtotal: 0,
      addItem: () => {},
      setQty: () => {},
      removeItem: () => {},
      clear: () => {},
    };
  }
  return ctx;
}
