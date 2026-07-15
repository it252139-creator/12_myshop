// src/hooks/useCart.js
import { useState, useEffect } from "react";

const KEY = "myitems:cart";

export function useCart() {
  // 内部では `{ id, quantity }` の配列を管理し、Cart.jsx が期待する `entries` に合わせる
  const [entries, setEntries] = useState(() => {
    try {
      const saved = localStorage.getItem(KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(entries));
    } catch (e) {
      // ignore
    }
  }, [entries]);

  const add = (id) => {
    setEntries((prev) => {
      const found = prev.find((p) => p.id === id);
      if (found) {
        return prev.map((p) => (p.id === id ? { ...p, quantity: p.quantity + 1 } : p));
      }
      return [...prev, { id, quantity: 1 }];
    });
  };

  const update = (id, quantity) => {
    setEntries((prev) => {
      if (quantity <= 0) return prev.filter((p) => p.id !== id);
      return prev.map((p) => (p.id === id ? { ...p, quantity } : p));
    });
  };

  const remove = (id) => setEntries((prev) => prev.filter((p) => p.id !== id));

  const clear = () => setEntries([]);

  const total = entries.reduce((s, it) => s + (it.quantity || 0), 0);

  return { entries, add, update, remove, clear, total };
}
