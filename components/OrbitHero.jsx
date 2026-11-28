"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import Sparkle from "./Sparkle";

const stars = [
  [12, 22, 18, 0], [84, 18, 12, 1.2], [72, 76, 22, 2.1], [20, 70, 14, 0.6],
  [50, 10, 10, 1.8], [92, 52, 16, 0.3], [6, 46, 10, 2.6], [36, 86, 12, 1.4],
];

export default function OrbitHero() {
  const scene = useRef(null);
  useEffect(() => {
    const el = scene.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0, tx = 0, ty = 0, cx = 0, cy = 0;
    const onMove = (e) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const loop = () => {
      cx += (tx - cx) * 0.06; cy += (ty - cy) * 0.06;
      el.style.setProperty("--mx", cx.toFixed(3));
      el.style.setProperty("--my", cy.toFixed(3));
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("pointermove", onMove); };
  }, []);

  return (
    <section className="orbit" ref={scene}>
      <div className="orbit-glow" aria-hidden="true" />
      {stars.map(([x, y, s, d], i) => (
        <span key={i} className="orbit-star" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${d}s` }} aria-hidden="true">
          <Sparkle size={s} />
        </span>
      ))}

      <div className="orbit-scene">
        <div className="orbit-ring back" aria-hidden="true">
          <Image src="/img/ring.webp" alt="" fill priority sizes="90vw" />
        </div>
        <div className="orbit-logo">
          <Image src="/img/logo.png" alt="DO48 Studios" width={916} height={528} priority />
          <span className="orbit-sweep" aria-hidden="true" />
        </div>
        <div className="orbit-ring front" aria-hidden="true">
          <Image src="/img/ring.webp" alt="" fill sizes="90vw" />
        </div>
      </div>

      <div className="orbit-copy">
        <span className="label">Drop 01 — Medellín · Pre-orden abierta</span>
        <h1 className="orbit-title">Elevated <em className="chrome-text">basics</em></h1>
        <div className="orbit-actions">
          <Link href="#tienda" className="btn btn-chrome">Pre-ordenar ↗</Link>
          <Link href="#como-funciona" className="btn btn-ghost">Cómo funciona</Link>
        </div>
      </div>
      <a href="#tienda" className="orbit-scroll" aria-label="Bajar"><span /></a>
    </section>
  );
}
