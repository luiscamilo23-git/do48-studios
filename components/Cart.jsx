"use client";
import { createContext, useContext, useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { formatCOP } from "@/lib/products";
import Sparkle from "./Sparkle";

const CartCtx = createContext(null);
export const useCart = () => useContext(CartCtx);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState("cart"); // cart | form | done
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    try { const s = localStorage.getItem("do48-preorden"); if (s) setItems(JSON.parse(s)); } catch {}
  }, []);
  useEffect(() => {
    try { localStorage.setItem("do48-preorden", JSON.stringify(items)); } catch {}
  }, [items]);

  const add = useCallback((p, size, goToForm = false) => {
    setItems((prev) => {
      const key = p.slug + "-" + size;
      const ex = prev.find((i) => i.key === key);
      if (ex) return prev.map((i) => (i.key === key ? { ...i, qty: Math.min(10, i.qty + 1) } : i));
      return [...prev, { key, slug: p.slug, name: p.name, price: p.price, img: p.images[0], size, qty: 1 }];
    });
    setStep(goToForm ? "form" : "cart");
    setError("");
    setOpen(true);
  }, []);
  const setQty = (key, qty) =>
    setItems((prev) => (qty <= 0 ? prev.filter((i) => i.key !== key) : prev.map((i) => (i.key === key ? { ...i, qty: Math.min(10, qty) } : i))));

  const count = items.reduce((a, i) => a + i.qty, 0);
  const total = items.reduce((a, i) => a + i.qty * i.price, 0);

  const close = () => { setOpen(false); if (step === "done") setStep("cart"); };

  const submit = async (e) => {
    e.preventDefault();
    setSending(true); setError("");
    const f = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch("/api/preorden", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...f, items: items.map(({ slug, size, qty }) => ({ slug, size, qty })) }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Algo salió mal");
      setItems([]); setStep("done");
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <CartCtx.Provider value={{ items, add, setQty, count, total, open, setOpen }}>
      {children}
      <div className={`drawer-overlay ${open ? "is-open" : ""}`} onClick={close} />
      <aside className={`drawer ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <div className="drawer-head">
          <span className="label">{step === "form" ? "Tus datos" : step === "done" ? "Listo" : `Mi pre-orden (${count})`}</span>
          <button className="link" onClick={close}>Cerrar</button>
        </div>

        {step === "cart" && (
          <>
            <div className="drawer-body">
              <div className="note"><Sparkle size={12} /> Esto es una <b>pre-orden</b>: no pagas nada ahora. Nos ayuda a saber qué piezas producir.</div>
              {items.length === 0 && <p className="muted">Aún no has elegido piezas.</p>}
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
              <div className="row"><span className="label">Valor estimado</span><strong>{formatCOP(total)}</strong></div>
              <button className="btn btn-chrome w-full" disabled={!items.length} onClick={() => setStep("form")}>Continuar pre-orden →</button>
            </div>
          </>
        )}

        {step === "form" && (
          <form className="drawer-form" onSubmit={submit}>
            <div className="drawer-body">
              <button type="button" className="link muted" onClick={() => setStep("cart")}>← Volver ({count} {count === 1 ? "pieza" : "piezas"})</button>
              <p className="muted small">Déjanos tus datos. Si el drop sale a producción, te contactamos primero para confirmar talla y pago.</p>
              <div className="pf">
                <label>Nombre<input name="name" required minLength={2} maxLength={80} autoComplete="name" /></label>
                <label>Celular / WhatsApp<input name="phone" required inputMode="tel" pattern="[+\d\s()\-]{7,20}" maxLength={20} autoComplete="tel" placeholder="300 000 0000" /></label>
                <label>Correo <span className="muted">(opcional)</span><input name="email" type="email" maxLength={120} autoComplete="email" /></label>
                <label>Ciudad<input name="city" maxLength={60} autoComplete="address-level2" placeholder="Medellín" /></label>
                <label>Comentarios <span className="muted">(opcional)</span><textarea name="notes" rows={2} maxLength={300} /></label>
                <input name="website" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
              </div>
              {error && <span className="warn">{error}</span>}
            </div>
            <div className="drawer-foot">
              <div className="row"><span className="label">Hoy pagas</span><strong>$0</strong></div>
              <button className="btn btn-chrome w-full" disabled={sending || !items.length}>{sending ? "Enviando…" : "Enviar pre-orden ✦"}</button>
            </div>
          </form>
        )}

        {step === "done" && (
          <div className="drawer-body done">
            <Sparkle size={56} className="spin" />
            <h3>¡Pre-orden recibida!</h3>
            <p className="muted">Gracias por ser parte del Drop 01. No se hizo ningún cobro. Si la colección sale a producción, serás de las primeras personas en saberlo.</p>
            <button className="btn btn-ghost" onClick={close}>Seguir viendo</button>
          </div>
        )}
      </aside>
    </CartCtx.Provider>
  );
}
