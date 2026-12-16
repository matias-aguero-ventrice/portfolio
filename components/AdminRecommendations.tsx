"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, Check, X, Trash2, Undo2, LogOut, ExternalLink } from "lucide-react";

type Rec = {
  id: string; status: "pending" | "approved" | "rejected"; createdAt: string; decidedAt?: string;
  name: string; role: string; relation: string; text: string; email?: string; linkedin?: string;
  author?: string; pubRole?: string; quoteEs?: string; quoteEn?: string;
};
type Tab = "pending" | "approved" | "rejected";

const inp = "w-full rounded-lg border bg-transparent px-3 py-2 text-sm outline-none transition-colors focus:border-[var(--accent)]";
const bs = { borderColor: "var(--border)", color: "var(--text-primary)" } as const;
const muted = { color: "var(--text-secondary)" } as const;

export function AdminRecommendations() {
  const [state, setState] = useState<"loading" | "login" | "ready" | "error">("loading");
  const [list, setList] = useState<Rec[]>([]);
  const [tab, setTab] = useState<Tab>("pending");
  const [pwd, setPwd] = useState("");
  const [loginErr, setLoginErr] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    const r = await fetch("/api/admin/recomendaciones", { cache: "no-store" });
    if (r.status === 401) return setState("login");
    const d = await r.json();
    if (!d.ok) return setState("error");
    setList(d.list);
    setState("ready");
  }, []);

  useEffect(() => {
    load().catch(() => setState("error"));
  }, [load]);

  const login = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setLoginErr("");
    const r = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password: pwd }) });
    setBusy(false);
    if (r.ok) {
      setPwd("");
      setState("loading");
      load();
    } else if (r.status === 503) setLoginErr("Falta configurar ADMIN_PASSWORD en Vercel (mínimo 8 caracteres).");
    else setLoginErr("Clave incorrecta.");
  };

  const logout = async () => {
    await fetch("/api/admin/login", { method: "DELETE" });
    setState("login");
  };

  const act = async (body: Record<string, unknown>) => {
    setBusy(true);
    const r = await fetch("/api/admin/recomendaciones", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    setBusy(false);
    if (!r.ok) {
      const d = await r.json().catch(() => ({}));
      alert(d.error === "incomplete" ? "Completá autor, cargo y los dos textos (mínimo 20 caracteres)." : "No se pudo guardar. Probá de nuevo.");
      return false;
    }
    await load();
    return true;
  };

  const count = (s: Tab) => list.filter((r) => r.status === s).length;
  const shown = list.filter((r) => r.status === tab);

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6">
      <div className="mb-6 flex items-center justify-between">
        <Link href="/" className="inline-flex items-center gap-2 text-sm hover:text-[var(--accent)]" style={muted}>
          <ArrowLeft className="h-4 w-4" /> Portfolio
        </Link>
        {state === "ready" && (
          <button onClick={logout} className="inline-flex items-center gap-1.5 text-sm hover:text-[var(--accent)]" style={muted}>
            <LogOut className="h-4 w-4" /> Salir
          </button>
        )}
      </div>
      <h1 className="text-2xl font-bold sm:text-3xl" style={{ color: "var(--text-primary)" }}>Recomendaciones recibidas</h1>

      {state === "loading" && <p className="mt-6 text-sm" style={muted}>Cargando…</p>}
      {state === "error" && <p className="mt-6 text-sm text-red-600">No se pudo leer el almacenamiento. Revisá que la tienda de Blob esté conectada al proyecto.</p>}

      {state === "login" && (
        <form onSubmit={login} className="mt-6 max-w-sm space-y-3">
          <label htmlFor="pwd" className="block text-sm" style={muted}>Clave de administración</label>
          <input id="pwd" type="password" value={pwd} onChange={(e) => setPwd(e.target.value)} autoComplete="current-password" required className={inp} style={bs} />
          <button disabled={busy} className="rounded-lg px-5 py-2 text-sm font-semibold text-white disabled:opacity-50" style={{ backgroundColor: "var(--accent-strong)" }}>
            {busy ? "Entrando…" : "Entrar"}
          </button>
          {loginErr && <p role="alert" className="text-sm text-red-600">{loginErr}</p>}
        </form>
      )}

      {state === "ready" && (
        <>
          <div className="mt-6 flex gap-2" role="tablist">
            {([["pending", "Pendientes"], ["approved", "Publicadas"], ["rejected", "Rechazadas"]] as [Tab, string][]).map(([k, label]) => (
              <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className="rounded-full border px-4 py-1.5 text-sm transition-colors" style={tab === k ? { borderColor: "var(--accent)", color: "var(--accent)" } : { borderColor: "var(--border)", ...muted }}>
                {label} ({count(k)})
              </button>
            ))}
          </div>
          {shown.length === 0 && <p className="mt-8 text-sm" style={muted}>No hay recomendaciones en esta lista.</p>}
          <div className="mt-6 space-y-5">
            {shown.map((r) => (<Card key={r.id} r={r} busy={busy} act={act} />))}
          </div>
        </>
      )}
    </main>
  );
}

function Card({ r, busy, act }: { r: Rec; busy: boolean; act: (b: Record<string, unknown>) => Promise<boolean> }) {
  const [author, setAuthor] = useState(r.author ?? r.name);
  const [role, setRole] = useState(r.pubRole ?? r.role);
  const [es, setEs] = useState(r.quoteEs ?? r.text);
  const [en, setEn] = useState(r.quoteEn ?? r.text);
  const date = new Date(r.createdAt).toLocaleString("es-AR");

  return (
    <article className="rounded-2xl border p-5" style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}>
      <p className="text-xs" style={muted}>{date} · {r.relation || "—"}</p>
      <p className="mt-1 font-semibold" style={{ color: "var(--text-primary)" }}>{r.name} <span className="font-normal" style={muted}>— {r.role}</span></p>
      <p className="mt-1 text-xs" style={muted}>
        {r.email ? `Email: ${r.email}` : "Sin email"}
        {r.linkedin && (<> · <a href={r.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 underline">LinkedIn <ExternalLink className="h-3 w-3" /></a></>)}
        {" · Autorizó publicar con nombre y cargo"}
      </p>
      <blockquote className="mt-3 border-l-2 pl-3 text-sm italic" style={{ borderColor: "var(--border)", ...muted }}>{r.text}</blockquote>

      {r.status !== "rejected" && (
        <div className="mt-4 space-y-3">
          <p className="text-xs font-medium" style={muted}>Como se publica (editable)</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <input aria-label="Autor" value={author} onChange={(e) => setAuthor(e.target.value)} className={inp} style={bs} maxLength={120} />
            <input aria-label="Cargo" value={role} onChange={(e) => setRole(e.target.value)} className={inp} style={bs} maxLength={160} />
          </div>
          <label className="block text-xs" style={muted}>Texto en español
            <textarea value={es} onChange={(e) => setEs(e.target.value)} rows={4} className={`${inp} mt-1`} style={bs} maxLength={1500} />
          </label>
          <label className="block text-xs" style={muted}>Texto en inglés (traducilo o dejá el original)
            <textarea value={en} onChange={(e) => setEn(e.target.value)} rows={4} className={`${inp} mt-1`} style={bs} maxLength={1500} />
          </label>
        </div>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        {r.status === "pending" && (
          <>
            <button disabled={busy} onClick={() => act({ id: r.id, action: "approve", author, role, quoteEs: es, quoteEn: en })} className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold text-white disabled:opacity-50" style={{ backgroundColor: "var(--accent-strong)" }}>
              <Check className="h-4 w-4" /> Aprobar y publicar
            </button>
            <button disabled={busy} onClick={() => act({ id: r.id, action: "reject" })} className="inline-flex items-center gap-1.5 rounded-lg border px-4 py-2 text-sm disabled:opacity-50" style={bs}>
              <X className="h-4 w-4" /> Rechazar
            </button>
          </>
        )}
        {r.status === "approved" && (
          <>
            <button disabled={busy} onClick={() => act({ id: r.id, action: "approve", author, role, quoteEs: es, quoteEn: en })} className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold text-white disabled:opacity-50" style={{ backgroundColor: "var(--accent-strong)" }}>
              <Check className="h-4 w-4" /> Guardar cambios
            </button>
            <button disabled={busy} onClick={() => act({ id: r.id, action: "pending" })} className="inline-flex items-center gap-1.5 rounded-lg border px-4 py-2 text-sm disabled:opacity-50" style={bs}>
              <Undo2 className="h-4 w-4" /> Quitar de la web
            </button>
          </>
        )}
        {r.status === "rejected" && (
          <button disabled={busy} onClick={() => act({ id: r.id, action: "pending" })} className="inline-flex items-center gap-1.5 rounded-lg border px-4 py-2 text-sm disabled:opacity-50" style={bs}>
            <Undo2 className="h-4 w-4" /> Volver a pendientes
          </button>
        )}
        <button disabled={busy} onClick={() => confirm("¿Eliminar definitivamente?") && act({ id: r.id, action: "delete" })} className="ml-auto inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-red-600 disabled:opacity-50">
          <Trash2 className="h-4 w-4" /> Eliminar
        </button>
      </div>
    </article>
  );
}
