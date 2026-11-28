import "server-only";
import { put, list, get } from "@vercel/blob";

const PREFIX = "preordenes/";

export async function savePreorder(data) {
  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  await put(`${PREFIX}${id}.json`, JSON.stringify({ id, ...data }), {
    access: "private",
    contentType: "application/json",
    addRandomSuffix: false,
  });
  return id;
}

export async function getPreorders() {
  const blobs = [];
  let cursor;
  do {
    const res = await list({ prefix: PREFIX, cursor, limit: 1000 });
    blobs.push(...res.blobs);
    cursor = res.hasMore ? res.cursor : undefined;
  } while (cursor);

  const rows = await Promise.all(
    blobs.map(async (b) => {
      try {
        const r = await get(b.pathname, { access: "private", useCache: false });
        if (!r?.stream) return null;
        return JSON.parse(await new Response(r.stream).text());
      } catch {
        return null;
      }
    })
  );
  return rows.filter(Boolean).sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}
