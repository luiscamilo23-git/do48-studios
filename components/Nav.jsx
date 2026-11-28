"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useCart } from "./Cart";

export default function Nav() {
  const { count, setOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 30);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`nav ${scrolled ? "is-scrolled" : ""}`}>
      <nav className="nav-links">
        <button className="link burger" onClick={() => setMenu(!menu)}>{menu ? "Cerrar" : "Menú"}</button>
        <div className={`nav-left ${menu ? "is-open" : ""}`} onClick={() => setMenu(false)}>
          <Link href="/#tienda">Tienda</Link>
          <Link href="/#blancas">Light</Link>
          <Link href="/#negras">Dark</Link>
          <Link href="/#lookbook">Lookbook</Link>
        </div>
      </nav>
      <Link href="/" className="nav-logo" aria-label="DO48 Studios inicio">
        <Image src="/img/logo.png" alt="DO48 Studios" width={916} height={528} priority />
      </Link>
      <div className="nav-right">
        <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hide-sm">Instagram</a>
        <button className="link" onClick={() => setOpen(true)}>Pre-orden ({count})</button>
      </div>
    </header>
  );
}
