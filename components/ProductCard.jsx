"use client";
import Image from "next/image";
import Link from "next/link";
import { formatCOP } from "@/lib/products";
import { useCart } from "./Cart";

export default function ProductCard({ p, priority = false }) {
  const { add } = useCart();
  return (
    <article className="card">
      <Link href={`/producto/${p.slug}`} className="card-media">
        <Image src={p.images[0]} alt={p.name} fill sizes="(max-width: 700px) 50vw, 25vw" priority={priority} className="img-a" />
        {p.images[1] && <Image src={p.images[1]} alt="" fill sizes="(max-width: 700px) 50vw, 25vw" className="img-b" />}
        <span className="chip">{p.tag}</span>
      </Link>
      <button className="quick" onClick={() => add(p, "S")}>+ Pre-ordenar rápido (S)</button>
      <div className="card-info">
        <Link href={`/producto/${p.slug}`}>{p.name}</Link>
        <span className="swatch" style={{ background: p.swatch }} title={p.color} />
      </div>
      <span className="price">{formatCOP(p.price)}</span>
    </article>
  );
}
