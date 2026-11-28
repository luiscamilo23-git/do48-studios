"use client";
import { useState } from "react";
import { SIZES } from "@/lib/products";
import { useCart } from "./Cart";

export default function AddToCart({ p }) {
  const [size, setSize] = useState("S");
  const { add } = useCart();
  return (
    <div className="atc">
      <span className="label">Talla</span>
      <div className="sizes">
        {SIZES.map((s) => (
          <button key={s} className={s === size ? "on" : ""} onClick={() => setSize(s)}>{s}</button>
        ))}
      </div>
      <button className="btn btn-chrome w-full" onClick={() => add(p, size)}>Añadir al carrito</button>
    </div>
  );
}
