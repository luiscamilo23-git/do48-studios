import "server-only";
import { cookies } from "next/headers";
import { createHash, timingSafeEqual } from "node:crypto";

const hash = (s) => createHash("sha256").update("do48:" + String(s)).digest();

export function checkKey(key) {
  const real = process.env.ADMIN_KEY;
  if (!real || !key) return false;
  return timingSafeEqual(hash(key), hash(real));
}

// La cookie guarda un hash, no la clave
export const sessionToken = (key) => hash(key).toString("hex");

export async function isAdmin() {
  const real = process.env.ADMIN_KEY;
  const c = (await cookies()).get("do48_admin")?.value;
  if (!real || !c || c.length !== 64) return false;
  return timingSafeEqual(Buffer.from(c, "hex"), hash(real));
}
