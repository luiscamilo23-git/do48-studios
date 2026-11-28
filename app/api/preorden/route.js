import { NextResponse } from "next/server";
import { products, SIZES } from "@/lib/products";
import { savePreorder } from "@/lib/preorders";

const clean = (v, max) => String(v ?? "").replace(/[\u0000-\u001f]/g, " ").trim().slice(0, max);

export async function POST(req) {
  let body;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Solicitud inválida" }, { status: 400 }); }

  // honeypot anti-bots
  if (body.website) return NextResponse.json({ ok: true });

  const name = clean(body.name, 80);
  const phone = clean(body.phone, 30);
  const email = clean(body.email, 120);
  const city = clean(body.city, 60);
  const notes = clean(body.notes, 300);

  if (name.length < 2) return NextResponse.json({ error: "Escribe tu nombre" }, { status: 400 });
  if (!/^[+\d\s()-]{7,20}$/.test(phone)) return NextResponse.json({ error: "Escribe un celular válido" }, { status: 400 });
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: "Correo no válido" }, { status: 400 });

  const items = (Array.isArray(body.items) ? body.items : []).slice(0, 20).flatMap((i) => {
    const p = products.find((x) => x.slug === i?.slug);
    const qty = Math.min(10, Math.max(1, parseInt(i?.qty, 10) || 1));
    if (!p || !SIZES.includes(i?.size)) return [];
    return [{ slug: p.slug, name: p.name, size: i.size, qty, price: p.price }];
  });
  if (!items.length) return NextResponse.json({ error: "Tu pre-orden está vacía" }, { status: 400 });

  try {
    const id = await savePreorder({
      createdAt: new Date().toISOString(),
      name, phone, email, city, notes, items,
      total: items.reduce((a, i) => a + i.qty * i.price, 0),
    });
    return NextResponse.json({ ok: true, id });
  } catch (e) {
    console.error("preorder save failed", e);
    return NextResponse.json({ error: "No pudimos guardar tu pre-orden. Intenta de nuevo." }, { status: 500 });
  }
}
