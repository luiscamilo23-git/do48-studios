import { isAdmin } from "@/lib/admin";
import { getPreorders } from "@/lib/preorders";

const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;

export async function GET() {
  if (!(await isAdmin())) return new Response("No autorizado", { status: 401 });
  const rows = await getPreorders();
  const head = ["fecha", "nombre", "celular", "correo", "ciudad", "producto", "talla", "cantidad", "notas"];
  const lines = [head.join(",")];
  for (const r of rows) for (const i of r.items)
    lines.push([r.createdAt, r.name, r.phone, r.email, r.city, i.name, i.size, i.qty, r.notes].map(esc).join(","));
  return new Response("﻿" + lines.join("\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="preordenes-do48.csv"',
      "Cache-Control": "no-store",
    },
  });
}
