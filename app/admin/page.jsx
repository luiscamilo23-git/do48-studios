import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { checkKey, isAdmin, sessionToken } from "@/lib/admin";
import { getPreorders } from "@/lib/preorders";
import { products, SIZES, formatCOP } from "@/lib/products";

export const dynamic = "force-dynamic";
export const metadata = { title: "Pre-órdenes — DO48 Studios", robots: { index: false, follow: false } };

async function login(formData) {
  "use server";
  const key = String(formData.get("key") || "");
  if (!checkKey(key)) redirect("/admin?error=1");
  (await cookies()).set("do48_admin", sessionToken(key), { httpOnly: true, secure: true, sameSite: "strict", path: "/", maxAge: 60 * 60 * 24 * 30 });
  redirect("/admin");
}

async function logout() {
  "use server";
  (await cookies()).delete("do48_admin");
  redirect("/admin");
}

export default async function Admin({ searchParams }) {
  const { error } = await searchParams;
  if (!(await isAdmin())) {
    return (
      <section className="admin admin-login">
        <span className="label">DO48 Studios</span>
        <h1 className="h2">Panel de <em>pre-órdenes</em></h1>
        <form action={login} className="pf">
          <input type="password" name="key" placeholder="Clave de acceso" required autoComplete="current-password" />
          {error && <span className="warn">Clave incorrecta</span>}
          <button className="btn btn-chrome">Entrar</button>
        </form>
      </section>
    );
  }

  const rows = await getPreorders();
  const units = rows.reduce((a, r) => a + r.items.reduce((b, i) => b + i.qty, 0), 0);
  const value = rows.reduce((a, r) => a + r.total, 0);
  const matrix = products.map((p) => {
    const bySize = Object.fromEntries(SIZES.map((s) => [s, 0]));
    for (const r of rows) for (const i of r.items) if (i.slug === p.slug) bySize[i.size] += i.qty;
    return { p, bySize, total: Object.values(bySize).reduce((a, b) => a + b, 0) };
  }).sort((a, b) => b.total - a.total);

  return (
    <section className="admin">
      <div className="sec-head">
        <h1 className="h2">Pre-<em>órdenes</em></h1>
        <div className="admin-actions">
          <a className="btn btn-ghost" href="/api/admin/export">Descargar Excel (CSV)</a>
          <form action={logout}><button className="btn btn-ghost">Salir</button></form>
        </div>
      </div>

      <div className="kpis">
        <div><span className="label">Pre-órdenes</span><strong className="chrome-text">{rows.length}</strong></div>
        <div><span className="label">Camisetas pedidas</span><strong className="chrome-text">{units}</strong></div>
        <div><span className="label">Valor potencial</span><strong className="chrome-text">{formatCOP(value)}</strong></div>
      </div>

      <h2 className="label admin-sub">Demanda por producto y talla</h2>
      <div className="table-wrap">
        <table className="tbl">
          <thead><tr><th>Producto</th>{SIZES.map((s) => <th key={s}>{s}</th>)}<th>Total</th></tr></thead>
          <tbody>
            {matrix.map(({ p, bySize, total }) => (
              <tr key={p.slug}><td>{p.name}</td>{SIZES.map((s) => <td key={s}>{bySize[s] || "—"}</td>)}<td><strong>{total}</strong></td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="label admin-sub">Últimas pre-órdenes</h2>
      <div className="table-wrap">
        <table className="tbl">
          <thead><tr><th>Fecha</th><th>Nombre</th><th>Celular</th><th>Correo</th><th>Ciudad</th><th>Pedido</th><th>Notas</th></tr></thead>
          <tbody>
            {rows.length === 0 && <tr><td colSpan={7} className="muted">Aún no hay pre-órdenes.</td></tr>}
            {rows.map((r) => (
              <tr key={r.id}>
                <td>{new Date(r.createdAt).toLocaleString("es-CO", { timeZone: "America/Bogota", dateStyle: "short", timeStyle: "short" })}</td>
                <td>{r.name}</td>
                <td><a href={`tel:${r.phone}`}>{r.phone}</a></td>
                <td>{r.email || "—"}</td>
                <td>{r.city || "—"}</td>
                <td>{r.items.map((i) => `${i.name} (${i.size}) x${i.qty}`).join(", ")}</td>
                <td>{r.notes || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
