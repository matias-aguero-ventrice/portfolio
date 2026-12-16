import "server-only";
import { get, put } from "@vercel/blob";
import { unstable_cache } from "next/cache";

/* Recomendaciones recibidas. Se guardan en un unico archivo JSON privado de Vercel Blob. */
export type Rec = {
  id: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
  decidedAt?: string;
  name: string;
  role: string;
  relation: string;
  text: string; // texto original, tal como lo envio la persona
  email?: string;
  linkedin?: string;
  // version publicada (editable al aprobar)
  author?: string;
  pubRole?: string;
  quoteEs?: string;
  quoteEn?: string;
};

const PATH = "recomendaciones/data.json";

export async function readAll(): Promise<Rec[]> {
  const r = await get(PATH, { access: "private", useCache: false });
  if (!r || r.statusCode !== 200) return [];
  const raw = await new Response(r.stream).text();
  try {
    const list = JSON.parse(raw);
    return Array.isArray(list) ? (list as Rec[]) : [];
  } catch {
    return [];
  }
}

export async function writeAll(list: Rec[]) {
  await put(PATH, JSON.stringify(list), {
    access: "private",
    contentType: "application/json",
    allowOverwrite: true,
    addRandomSuffix: false,
  });
}

export async function addPending(rec: Omit<Rec, "id" | "status" | "createdAt">) {
  const list = await readAll();
  list.push({ ...rec, id: crypto.randomUUID(), status: "pending", createdAt: new Date().toISOString() });
  await writeAll(list);
}

export type PublicRec = { author: string; role: string; es: string; en: string };

/* Solo lo aprobado, y solo los campos publicos (nunca email ni texto original). */
const readApproved = unstable_cache(
  async (): Promise<PublicRec[]> => {
    const list = await readAll();
    return list
      .filter((r) => r.status === "approved" && r.quoteEs && r.quoteEn)
      .map((r) => ({ author: r.author || r.name, role: r.pubRole || r.role, es: r.quoteEs as string, en: r.quoteEn as string }));
  },
  ["recs-approved"],
  { tags: ["recs"], revalidate: 3600 },
);

export async function getApproved(): Promise<PublicRec[]> {
  try {
    return await readApproved();
  } catch {
    return []; // sin Blob configurado (por ejemplo en local): solo las recomendaciones fijas
  }
}
