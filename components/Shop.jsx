"use client";
import { useState } from "react";
import { products } from "@/lib/products";
import ProductCard from "./ProductCard";

const tabs = [["all", "Todo"], ["light", "Light"], ["dark", "Dark"]];

export default function Shop() {
  const [f, setF] = useState("all");
  const list = f === "all" ? products : products.filter((p) => p.tone === f);
  return (
    <>
      <div className="tabs" role="tablist">
        {tabs.map(([k, l]) => (
          <button key={k} role="tab" aria-selected={f === k} className={f === k ? "on" : ""} onClick={() => setF(k)}>{l}</button>
        ))}
      </div>
      <div className="grid">
        {list.map((p, i) => <ProductCard key={p.slug} p={p} priority={i < 4} />)}
      </div>
    </>
  );
}
