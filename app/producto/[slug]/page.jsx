import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products, getProduct, formatCOP } from "@/lib/products";
import AddToCart from "@/components/AddToCart";
import ProductCard from "@/components/ProductCard";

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
  const more = products.filter((x) => x.slug !== p.slug).slice(0, 4);
  return (
    <>
      <section className="pdp">
        <div className="pdp-gallery">
          {p.images.map((src, i) => (
            <div key={src} className={`pdp-img ${i === 0 ? "first" : ""}`}>
              <Image src={src} alt={`${p.name} ${i + 1}`} fill priority={i === 0} sizes="(max-width:900px) 100vw, 60vw" />
            </div>
          ))}
        </div>
        <aside className="pdp-info">
          <Link href="/#tienda" className="muted small">← Volver a la tienda</Link>
          <span className="label">{p.tag} · {p.color}</span>
          <h1 className="pdp-title">{p.name}</h1>
          <span className="pdp-price">{formatCOP(p.price)} COP</span>
          <p className="pdp-desc">{p.desc}</p>
          <AddToCart p={p} />
          <ul className="pdp-list">
            <li>Edición limitada — Drop 01</li>
            <li>Hecho en Medellín, Colombia</li>
            <li>Envíos a toda Colombia</li>
            <li>Pedido y pago coordinado por WhatsApp</li>
          </ul>
        </aside>
      </section>
      <section className="section">
        <div className="sec-head"><h2 className="h2">También te <em>puede gustar</em></h2></div>
        <div className="grid">{more.map((x) => <ProductCard key={x.slug} p={x} />)}</div>
      </section>
    </>
  );
}
