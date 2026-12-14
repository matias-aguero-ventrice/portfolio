"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Footer } from "@/components/Footer";
import { LangToggle } from "@/components/LangToggle";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useI18n } from "@/lib/i18n";
import { changelog } from "@/lib/changelog";

const sectionTitle = "text-2xl font-bold tracking-tight sm:text-3xl";
const mono = "font-mono text-[11px] uppercase tracking-wider";

export function Changelog() {
  const { locale } = useI18n();
  const c = changelog[locale];
  const m = c.measurement;
  const card = { backgroundColor: "var(--surface)", borderColor: "var(--border)" } as const;

  return (
    <div style={{ backgroundColor: "var(--background)", color: "var(--text-primary)" }}>
      <header
        className="sticky top-0 z-30 border-b backdrop-blur"
        style={{ borderColor: "var(--border)", backgroundColor: "color-mix(in srgb, var(--background) 85%, transparent)" }}
      >
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/" className="inline-flex items-center gap-2 text-sm transition-colors hover:text-[var(--accent)]" style={{ color: "var(--text-secondary)" }}>
            <ArrowLeft className="h-4 w-4" />
            {c.back}
          </Link>
          <div className="flex items-center gap-1">
            <LangToggle />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        <p className={`${mono} font-semibold tracking-widest`} style={{ color: "var(--accent-strong)" }}>
          {c.eyebrow}
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">{c.title}</h1>
        <p className="mt-4 max-w-2xl text-lg" style={{ color: "var(--text-secondary)" }}>
          {c.intro}
        </p>

        <section className="mt-14">
          <h2 className={sectionTitle}>{c.measureTitle}</h2>
          <div className="mt-6 rounded-xl border p-5 sm:p-6" style={card}>
            <p className="font-semibold">{m.title}</p>
            <p className={`${mono} mt-1`} style={{ color: "var(--accent-strong)" }}>
              {m.measuredOn}
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[480px] text-left text-sm">
                <thead>
                  <tr>
                    {m.tableHead.map((h) => (
                      <th key={h} scope="col" className={`${mono} pb-2 pr-4 font-normal`} style={{ color: "var(--text-secondary)" }}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {m.rows.map((r) => (
                    <tr key={r[0]} className="border-t" style={{ borderColor: "var(--border)" }}>
                      {r.map((cell, i) =>
                        i === 0 ? (
                          <th key={i} scope="row" className="py-2 pr-4 font-medium">
                            {cell}
                          </th>
                        ) : (
                          <td key={i} className="py-2 pr-4">
                            {cell}
                          </td>
                        ),
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="mt-4 space-y-1 text-sm" style={{ color: "var(--text-secondary)" }}>
              {m.method.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <p className="mt-4 text-xs" style={{ color: "var(--text-secondary)" }}>
              {m.caveat}
            </p>
          </div>
        </section>

        <section className="mt-14">
          <h2 className={sectionTitle}>{c.logTitle}</h2>
          <ol className="mt-6 space-y-6">
            {c.log.map((e) => (
              <li key={e.date} className="rounded-xl border p-5 sm:p-6" style={card}>
                <p className={`${mono} font-semibold`} style={{ color: "var(--accent-strong)" }}>
                  {e.date}
                </p>
                <h3 className="mt-1 text-lg font-semibold">{e.title}</h3>
                <ul className="mt-3 space-y-2 text-sm" style={{ color: "var(--text-secondary)" }}>
                  {e.items.map((it) => (
                    <li key={it} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: "var(--accent)" }} />
                      {it}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <Footer />
    </div>
  );
}
