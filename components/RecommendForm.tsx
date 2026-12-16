"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { recommend } from "@/lib/recommend";

const field = "w-full rounded-lg border bg-transparent px-3 py-2.5 text-base outline-none transition-colors focus:border-[var(--accent)] sm:text-sm";
const fstyle = { borderColor: "var(--border)", color: "var(--text-primary)" } as const;
const lstyle = { color: "var(--text-secondary)" } as const;

export function RecommendForm({ prefillName = "", prefillRole = "" }: { prefillName?: string; prefillRole?: string }) {
  const { locale } = useI18n();
  const c = recommend[locale];
  const l = c.labels;
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [len, setLen] = useState(0);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    const f = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: f.get("name"), role: f.get("role"), relation: f.get("relation"), text: f.get("text"),
          email: f.get("email"), linkedin: f.get("linkedin"), website: f.get("website"), consent: f.get("consent") === "on",
        }),
      });
      const data = await res.json();
      setStatus(data.success ? "done" : "error");
    } catch {
      setStatus("error");
    }
  };

  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-16 sm:px-6">
      <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm transition-colors hover:text-[var(--accent)]" style={lstyle}>
        <ArrowLeft className="h-4 w-4" />
        {c.back}
      </Link>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl" style={{ color: "var(--text-primary)" }}>{c.title}</h1>
      <p className="mt-3 text-base" style={lstyle}>{c.intro}</p>
      <ul className="mt-4 space-y-1.5 text-sm" style={lstyle}>
        {c.notes.map((n) => (
          <li key={n} className="flex items-start gap-2">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: "var(--accent)" }} />
            {n}
          </li>
        ))}
      </ul>

      {status === "done" ? (
        <div className="mt-8 rounded-2xl border p-6 text-center" style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }} role="status">
          <CheckCircle className="mx-auto h-8 w-8" style={{ color: "var(--accent)" }} />
          <p className="mt-3 text-xl font-semibold" style={{ color: "var(--text-primary)" }}>{l.thanks}</p>
          <p className="mt-1 text-sm" style={lstyle}>{l.thanksText}</p>
        </div>
      ) : (
        <form onSubmit={submit} className="mt-8 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="r-name" className="mb-1.5 block text-xs font-medium" style={lstyle}>{l.name}</label>
              <input id="r-name" name="name" required maxLength={120} defaultValue={prefillName} placeholder={l.namePh} autoComplete="name" className={field} style={fstyle} />
            </div>
            <div>
              <label htmlFor="r-role" className="mb-1.5 block text-xs font-medium" style={lstyle}>{l.role}</label>
              <input id="r-role" name="role" required maxLength={160} defaultValue={prefillRole} placeholder={l.rolePh} autoComplete="organization-title" className={field} style={fstyle} />
            </div>
          </div>
          <div>
            <label htmlFor="r-rel" className="mb-1.5 block text-xs font-medium" style={lstyle}>{l.relation}</label>
            <select id="r-rel" name="relation" className={field} style={{ ...fstyle, backgroundColor: "var(--surface)" }}>
              {l.relations.map((r) => (<option key={r} value={r}>{r}</option>))}
            </select>
          </div>
          <div>
            <label htmlFor="r-text" className="mb-1.5 block text-xs font-medium" style={lstyle}>{l.text}</label>
            <textarea id="r-text" name="text" required minLength={40} maxLength={1500} rows={7} placeholder={l.textPh} onChange={(e) => setLen(e.target.value.length)} className={`${field} resize-y`} style={fstyle} />
            <p className="mt-1 text-xs" style={lstyle}>{l.textHint} ({len}/1500)</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="r-email" className="mb-1.5 block text-xs font-medium" style={lstyle}>{l.email}</label>
              <input id="r-email" name="email" type="email" maxLength={160} autoComplete="email" className={field} style={fstyle} />
              <p className="mt-1 text-xs" style={lstyle}>{l.emailHint}</p>
            </div>
            <div>
              <label htmlFor="r-li" className="mb-1.5 block text-xs font-medium" style={lstyle}>{l.linkedin}</label>
              <input id="r-li" name="linkedin" type="url" maxLength={200} placeholder={l.linkedinPh} className={field} style={fstyle} />
            </div>
          </div>
          <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          <label className="flex items-start gap-3 text-sm" style={lstyle}>
            <input type="checkbox" name="consent" required className="mt-1 h-4 w-4 shrink-0" />
            <span>{l.consent}</span>
          </label>
          <button type="submit" disabled={status === "sending"} className="inline-flex min-h-11 items-center rounded-lg px-6 py-2.5 text-sm font-semibold text-white transition-all hover:brightness-110 disabled:opacity-50" style={{ backgroundColor: "var(--accent-strong)" }}>
            {status === "sending" ? l.sending : l.send}
          </button>
          {status === "error" && <p role="alert" className="text-sm text-red-600">{l.error}</p>}
        </form>
      )}
    </main>
  );
}
