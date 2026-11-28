import Link from "next/link";
import { notFound } from "next/navigation";
import { products, getProduct, formatCOP } from "@/lib/products";
import AddToCart from "@/components/AddToCart";
import ProductCard from "@/components/ProductCard";
import Gallery from "@/components/Gallery";
import Sparkle from "@/components/Sparkle";
import Reveal from "@/components/Reveal";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return { title: `${p.name} — DO48 Studios`, description: p.desc, openGraph: { images: [p.images[0]] } };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const idx = products.findIndex((x) => x.slug === p.slug);
  const prev = products[(idx - 1 + products.length) % products.length];
  const next = products[(idx + 1) % products.length];
  const more = products.filter((x) => x.slug !== p.slug && x.tone !== p.tone).slice(0, 2)
    .concat(products.filter((x) => x.slug !== p.slug && x.tone === p.tone).slice(0, 2));

  return (
    <>
      <div className="pdp-crumbs">
        <Link href="/">Inicio</Link><span>/</span><Link href="/#tienda">Tienda</Link><span>/</span>
        <Link href={p.tone === "light" ? "/#blancas" : "/#negras"}>{p.tone === "light" ? "Light" : "Dark"}</Link><span>/</span>
        <span className="fg">{p.name}</span>
      </div>

      <section className="pdp">
        <Gallery images={p.images} name={p.name} />

        <aside className="pdp-info">
          <div className="pdp-top">
            <span className="pdp-num chrome-text">{String(idx + 1).padStart(2, "0")}</span>
            <span className="label">Drop 01 · Pieza {idx + 1} de {products.length}</span>
          </div>
          <h1 className="pdp-title">{p.name}</h1>
          <div className="pdp-meta">
            <span className="pdp-price chrome-text">{formatCOP(p.price)}</span>
            <span className="muted small">COP · Precio estimado</span>
          </div>
          <div className="pdp-color">
            <span className="swatch lg" style={{ background: p.swatch }} />
            <span>{p.color}</span>
            <span className="chip static">Pre-orden</span>
          </div>
          <p className="pdp-desc">{p.desc}</p>

          <AddToCart p={p} />

          <div className="perks">
            <div><Sparkle size={14} /><span>Edición<br />limitada</span></div>
            <div><Sparkle size={14} /><span>Hecho en<br />Medellín</span></div>
            <div><Sparkle size={14} /><span>Sin pago<br />anticipado</span></div>
          </div>

          <div className="acc">
            <details open>
              <summary>Detalles</summary>
              <ul>
                <li>Algodón peinado de alto gramaje, tacto suave</li>
                <li>{p.tone === "light" ? "Corte crop ajustado al cuerpo" : "Corte regular con caída limpia"}</li>
                <li>Detalle: {p.tag.toLowerCase()} — {p.color.toLowerCase()}</li>
              </ul>
            </details>
            <details>
              <summary>Cuidado</summary>
              <ul>
                <li>Lavar a mano o en ciclo delicado, al revés</li>
                <li>No usar secadora ni planchar sobre el detalle</li>
                <li>Secar a la sombra</li>
              </ul>
            </details>
            <details>
              <summary>¿Cómo funciona la pre-orden?</summary>
              <ul>
                <li>Eliges la pieza y tu talla, y dejas tus datos</li>
                <li>No se hace ningún cobro hoy</li>
                <li>Si el drop sale a producción, te contactamos primero para confirmar</li>
              </ul>
            </details>
          </div>
        </aside>
      </section>

      <div className="marquee pdp-marquee" aria-hidden="true">
        <div className="marquee-track">
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="marquee-group big">
              {Array.from({ length: 4 }).map((_, j) => (
                <span key={j}>{p.name}<Sparkle size={28} /></span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <nav className="pdp-nav">
        <Link href={`/producto/${prev.slug}`}><span className="label">← Anterior</span><strong>{prev.name}</strong></Link>
        <Link href={`/producto/${next.slug}`} className="right"><span className="label">Siguiente →</span><strong>{next.name}</strong></Link>
      </nav>

      <section className="section">
        <Reveal className="sec-head"><h2 className="h2">Completa <em>el look</em></h2><Link href="/#tienda" className="muted">Ver todo ↗</Link></Reveal>
        <div className="grid">{more.map((x) => <ProductCard key={x.slug} p={x} />)}</div>
      </section>
    </>
  );
}
