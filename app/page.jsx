import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import Sparkle from "@/components/Sparkle";
import Shop from "@/components/Shop";
import OrbitHero from "@/components/OrbitHero";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";

const light = products.filter((p) => p.tone === "light");
const dark = products.filter((p) => p.tone === "dark");
const look = ["/img/sol-wide.webp", "/img/silverstar-1.webp", "/img/fresa-1.webp", "/img/wings-2.webp", "/img/stars-2.webp", "/img/lace-1.webp", "/img/sol-3.webp", "/img/blackstar-2.webp"];

export default function Home() {
  return (
    <>
      <OrbitHero />

      {/* MARQUEE */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="marquee-group">
              {["DO48 STUDIOS", "ELEVATED BASICS", "MEDELLÍN", "DROP 01", "EDICIÓN LIMITADA", "PRE-ORDEN ABIERTA"].map((t) => (
                <span key={t}>{t}<Sparkle size={16} /></span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* WORDMARK + SHOP */}
      <section className="section" id="tienda">
        <Reveal className="wordmark-row">
          <h2 className="wordmark chrome-text">DO48</h2>
          <div className="wordmark-meta">
            <span>Drop 01 — Signature Tees</span>
            <span className="muted">Todas las camisetas · $85.000 COP</span>
          </div>
        </Reveal>
        <Shop />
      </section>

      {/* ABOUT */}
      <section className="about" id="nosotros">
        <Reveal className="about-inner">
          <Sparkle size={44} className="spin" />
          <p className="about-text">
            DO48 STUDIOS transforma los <span className="chrome-text">básicos</span> en piezas especiales.
            Camisetas exclusivas, versátiles y cuidadosamente seleccionadas, pensadas para quienes
            encuentran en los <em>pequeños detalles</em> una forma de destacar.
          </p>
          <div className="about-foot">
            <span className="label">Simplicidad · Estilo · Exclusividad</span>
            <span className="label">Medellín, CO</span>
          </div>
        </Reveal>
      </section>

      {/* COMO FUNCIONA */}
      <section className="section how" id="como-funciona">
        <Reveal className="sec-head"><h2 className="h2">Pre-orden <em>sin compromiso</em></h2><span className="muted">Drop 01 · prototipo</span></Reveal>
        <div className="how-grid">
          {[
            ["01", "Elige tu pieza", "Escoge las camisetas y la talla que quieres."],
            ["02", "Deja tus datos", "Nombre y celular. No pagas nada hoy."],
            ["03", "Te avisamos primero", "Si el drop sale a producción, te contactamos para confirmar y pagar."],
          ].map(([n, t, d], i) => (
            <Reveal key={n} className="how-step" delay={i * 120}>
              <span className="how-num chrome-text">{n}</span>
              <h3>{t}</h3>
              <p className="muted">{d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SPLIT LIGHT / DARK */}
      <section className="split">
        <Link href="#blancas" className="split-item">
          <Image src="/img/sol-2.webp" alt="Colección Light" fill sizes="(max-width:700px) 100vw, 50vw" />
          <div className="split-copy"><span className="label">Colección</span><h3>Light</h3><span>Ver {light.length} piezas ↗</span></div>
        </Link>
        <Link href="#negras" className="split-item">
          <Image src="/img/wings-1.webp" alt="Colección Dark" fill sizes="(max-width:700px) 100vw, 50vw" />
          <div className="split-copy"><span className="label">Colección</span><h3>Dark</h3><span>Ver {dark.length} piezas ↗</span></div>
        </Link>
      </section>

      <section className="section" id="blancas">
        <Reveal className="sec-head"><h2 className="h2">Light <em>edit</em></h2><span className="muted">Marfil · bordados y detalles</span></Reveal>
        <div className="grid grid-3">{light.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
      </section>

      {/* CHROME BANNER */}
      <section className="banner">
        <Image src="/img/chrome.webp" alt="" fill sizes="100vw" className="banner-img" />
        <Reveal className="banner-copy">
          <span className="label">Manifiesto</span>
          <h2>Lo básico nunca<br />tiene que ser <em className="chrome-text">común.</em></h2>
        </Reveal>
      </section>

      <section className="section" id="negras">
        <Reveal className="sec-head"><h2 className="h2">Dark <em>edit</em></h2><span className="muted">Negro · brillo, pedrería y lentejuela</span></Reveal>
        <div className="grid">{dark.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
      </section>

      {/* LOOKBOOK */}
      <section className="lookbook" id="lookbook">
        <Reveal className="sec-head pad"><h2 className="h2">Lookbook <em>01</em></h2><span className="muted">Desliza →</span></Reveal>
        <div className="look-track">
          {look.map((src, i) => (
            <div key={src} className={`look-item ${i % 3 === 0 ? "tall" : ""}`}>
              <Image src={src} alt={`Lookbook DO48 ${i + 1}`} fill sizes="(max-width:700px) 70vw, 30vw" />
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <Reveal className="cta-inner">
          <h2>Ayúdanos a decidir qué piezas producir.<br />Pre-ordena hoy, sin pagar nada.</h2>
          <Link className="btn btn-dark" href="#tienda">Hacer mi pre-orden ↗</Link>
        </Reveal>
        <span className="cta-mark" aria-hidden="true">DO48</span>
      </section>
    </>
  );
}
