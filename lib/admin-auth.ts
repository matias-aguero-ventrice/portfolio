import "server-only";
import { createHmac, timingSafeEqual } from "crypto";
import type { NextRequest } from "next/server";

export const COOKIE = "admin_session";
const TTL_MS = 12 * 60 * 60 * 1000;

const secret = () => process.env.ADMIN_PASSWORD ?? "";
const sign = (payload: string) => createHmac("sha256", `portfolio-admin:${secret()}`).update(payload).digest("hex");
const safeEq = (a: string, b: string) => {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  return ba.length === bb.length && timingSafeEqual(ba, bb);
};

export const adminConfigured = () => secret().length >= 8;

export function passwordOk(input: string) {
  const h = (s: string) => createHmac("sha256", "cmp").update(s).digest("hex");
  return adminConfigured() && safeEq(h(input), h(secret()));
}

export function makeToken() {
  const exp = String(Date.now() + TTL_MS);
  return `${exp}.${sign(exp)}`;
}

export function isAdmin(req: NextRequest) {
  if (!adminConfigured()) return false;
  const tok = req.cookies.get(COOKIE)?.value;
  if (!tok) return false;
  const [exp, sig] = tok.split(".");
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  return safeEq(sig, sign(exp));
}
