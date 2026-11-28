"use client";
import { createContext, useContext, useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { formatCOP, WHATSAPP } from "@/lib/products";

const CartCtx = createContext(null);
export const useCart = () => useContext(CartCtx);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try { const s = localStorage.getItem("do48-cart"); if (s) setItems(JSON.parse(s)); } catch {}
  }, []);
  useEffect(() => {
    try { localStorage.setItem("do48-cart", JSON.stringify(items)); } catch {}
  }, [items]);

  const add = useCallback((p, size) => {
    setItems((prev) => {
      const key = p.slug + "-" + size;
      const ex = prev.find((i) => i.key === key);
      if (ex) return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { key, slug: p.slug, name: p.name, price: p.price, img: p.images[0], size, qty: 1 }];
    });
    setOpen(true);
  }, []);
  const setQty = (key, qty) =>
    setItems((prev) => (qty <= 0 ? prev.filter((i) => i.key !== key) : prev.map((i) => (i.key === key ? { ...i, qty } : i))));

  const count = items.reduce((a, i) => a + i.qty, 0);
  const total = items.reduce((a, i) => a + i.qty * i.price, 0);

  const checkout = () => {
    const lines = items.map((i) => `• ${i.name} — Talla ${i.size} x${i.qty} (${formatCOP(i.price * i.qty)})`);
    const msg = `Hola DO48 Studios ✦ Quiero hacer este pedido:\n\n${lines.join("\n")}\n\nTotal: ${formatCOP(total)}`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <CartCtx.Provider value={{ items, add, setQty, count, total, open, setOpen }}>
      {children}
      <div className={`drawer-overlay ${open ? "is-open" : ""}`} onClick={() => setOpen(false)} />
      <aside className={`drawer ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <div className="drawer-head">
          <span className="label">Carrito ({count})</span>
          <button className="link" onClick={() => setOpen(false)}>Cerrar</button>
        </div>
        <div className="drawer-body">
          {items.length === 0 && <p className="muted">Tu carrito está vacío.</p>}
          {items.map((i) => (
            <div className="line" key={i.key}>
              <div className="line-img"><Image src={i.img} alt={i.name} fill sizes="80px" /></div>
              <div className="line-info">
                <strong>{i.name}</strong>
                <span className="muted">Talla {i.size}</span>
                <div className="qty">
                  <button onClick={() => setQty(i.key, i.qty - 1)} aria-label="Menos">−</button>
                  <span>{i.qty}</span>
                  <button onClick={() => setQty(i.key, i.qty + 1)} aria-label="Más">+</button>
                </div>
              </div>
              <span>{formatCOP(i.price * i.qty)}</span>
            </div>
          ))}
        </div>
        <div className="drawer-foot">
          <div className="row"><span className="label">Total</span><strong>{formatCOP(total)}</strong></div>
          <button className="btn btn-chrome w-full" disabled={!items.length} onClick={checkout}>
            Finalizar pedido por WhatsApp ↗
          </button>
        </div>
      </aside>
    </CartCtx.Provider>
  );
}
