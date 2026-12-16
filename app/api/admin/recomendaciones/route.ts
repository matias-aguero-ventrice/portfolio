import { NextRequest, NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { isAdmin } from "@/lib/admin-auth";
import { readAll, writeAll } from "@/lib/recommendations-store";

const cut = (v: unknown, n: number) => (typeof v === "string" ? v.trim().slice(0, n) : "");

export async function GET(req: NextRequest) {
  if (!isAdmin(req)) return NextResponse.json({ ok: false }, { status: 401 });
  try {
    const list = await readAll();
    list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    return NextResponse.json({ ok: true, list });
  } catch {
    return NextResponse.json({ ok: false, error: "storage" }, { status: 500 });
  }
}

/* PATCH { id, action: "approve" | "reject" | "pending" | "delete", author?, role?, quoteEs?, quoteEn? } */
export async function PATCH(req: NextRequest) {
  if (!isAdmin(req)) return NextResponse.json({ ok: false }, { status: 401 });
  const b = await req.json().catch(() => ({}));
  try {
    const list = await readAll();
    const i = list.findIndex((r) => r.id === b.id);
    if (i < 0) return NextResponse.json({ ok: false, error: "not_found" }, { status: 404 });
    const r = list[i];
    if (b.action === "delete") {
      list.splice(i, 1);
    } else if (b.action === "approve") {
      const author = cut(b.author, 120);
      const role = cut(b.role, 160);
      const quoteEs = cut(b.quoteEs, 1500);
      const quoteEn = cut(b.quoteEn, 1500);
      if (!author || !role || quoteEs.length < 20 || quoteEn.length < 20) {
        return NextResponse.json({ ok: false, error: "incomplete" }, { status: 400 });
      }
      list[i] = { ...r, status: "approved", decidedAt: new Date().toISOString(), author, pubRole: role, quoteEs, quoteEn };
    } else if (b.action === "reject") {
      list[i] = { ...r, status: "rejected", decidedAt: new Date().toISOString() };
    } else if (b.action === "pending") {
      list[i] = { ...r, status: "pending", decidedAt: undefined };
    } else {
      return NextResponse.json({ ok: false, error: "bad_action" }, { status: 400 });
    }
    await writeAll(list);
    revalidateTag("recs");
    revalidatePath("/");
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "storage" }, { status: 500 });
  }
}
