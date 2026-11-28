"use client";
import { useState } from "react";
import { SIZES, WHATSAPP, formatCOP } from "@/lib/products";
import { useCart } from "./Cart";

export default function AddToCart({ p }) {
  const [size, setSize] = useState(null);
  const [warn, setWarn] = useState(false);
  const { add } = useCart();
  const need = () => { if (!size) { setWarn(true); return false; } return true; };
  const buyNow = () => {
    if (!need()) return;
    const msg = `Hola DO48 Studios ✦ Quiero la ${p.name} en talla ${size} (${formatCOP(p.price)}).`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank");
  };
  return (
    <>
      <div className="atc">
        <div className="atc-row">
          <span className="label">Talla {size && <b className="fg">— {size}</b>}</span>
          <details className="sizeguide">
            <summary>Guía de tallas</summary>
            <table>
              <thead><tr><th></th><th>Busto</th><th>Largo</th></tr></thead>
              <tbody>
                <tr><td>XS</td><td>80 cm</td><td>{p.tone === "light" ? "42" : "60"} cm</td></tr>
                <tr><td>S</td><td>86 cm</td><td>{p.tone === "light" ? "44" : "62"} cm</td></tr>
                <tr><td>M</td><td>92 cm</td><td>{p.tone === "light" ? "46" : "64"} cm</td></tr>
                <tr><td>L</td><td>98 cm</td><td>{p.tone === "light" ? "48" : "66"} cm</td></tr>
              </tbody>
            </table>
          </details>
        </div>
        <div className={`sizes ${warn && !size ? "shake" : ""}`}>
          {SIZES.map((s) => (
            <button key={s} className={s === size ? "on" : ""} onClick={() => { setSize(s); setWarn(false); }}>{s}</button>
          ))}
        </div>
        {warn && !size && <span className="warn">Selecciona una talla</span>}
        <button className="btn btn-chrome w-full" onClick={() => need() && add(p, size)}>Añadir al carrito — {formatCOP(p.price)}</button>
        <button className="btn btn-ghost w-full" onClick={buyNow}>Comprar directo por WhatsApp ↗</button>
      </div>
      <div className="sticky-buy">
        <div><strong>{p.name}</strong><span className="muted">{formatCOP(p.price)}</span></div>
        <button className="btn btn-chrome" onClick={() => need() ? add(p, size) : window.scrollTo({ top: 0, behavior: "smooth" })}>
          {size ? `Añadir · ${size}` : "Elegir talla"}
        </button>
      </div>
    </>
  );
}
