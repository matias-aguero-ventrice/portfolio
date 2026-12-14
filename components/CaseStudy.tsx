"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check, Link2 } from "lucide-react";
import { Footer } from "@/components/Footer";
import { LangToggle } from "@/components/LangToggle";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useI18n } from "@/lib/i18n";
import type { CaseStudyContent } from "@/lib/misuper-case";

const sectionTitle = "text-2xl font-bold tracking-tight sm:text-3xl";

export function CaseStudy({
  content,
  siteUrl,
}: {
  content: Record<"es" | "en", CaseStudyContent>;
  siteUrl?: string;
}) {
  const { locale } = useI18n();
  const c = content[locale];
  const [copied, setCopied] = useState(false);
  const es = locale === "es";

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href.split("#")[0]);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* sin permiso de portapapeles: no hacemos nada */
    }
  }

  return (
    <div style={{ backgroundColor: "var(--background)", color: "var(--text-primary)" }}>
      <header
        className="sticky top-0 z-30 border-b backdrop-blur"
        style={{ borderColor: "var(--border)", backgroundColor: "color-mix(in srgb, var(--background) 85%, transparent)" }}
      >
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3 sm:px-6">
          <Link
            href="/#proyectos"
            className="inline-flex items-center gap-2 text-sm transition-colors hover:text-[var(--accent)]"
            style={{ color: "var(--text-secondary)" }}
          >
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
        <p className="font-mono text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--accent-strong)" }}>
          {c.eyebrow}
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">{c.title}</h1>
        <p className="mt-4 max-w-2xl text-lg" style={{ color: "var(--text-secondary)" }}>
          {c.tagline}
        </p>

        {c.illustrates && (
          <p className="mt-6 max-w-2xl border-l-2 pl-4 text-sm" style={{ borderColor: "var(--accent)", color: "var(--text-secondary)" }}>
            <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider" style={{ color: "var(--accent-strong)" }}>
              {es ? "Qué ilustra este caso" : "What this case illustrates"}
            </span>
            {c.illustrates}
          </p>
        )}

        <dl
          className="mt-8 grid gap-4 rounded-xl border p-5 sm:grid-cols-2"
          style={{ backgroundColor: "var(--surface)", borderColor: "var(--border)" }}
        >
          {(["role", "status", "stack", "site"] as const).filter((key) => c.meta[key]).map((key) => (
            <div key={key} className={key === "stack" ? "sm:col-span-2" : undefined}>
              <dt className="font-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--text-secondary)" }}>
                {c.metaLabels[key]}
              </dt>
              <dd className="mt-1 text-sm font-medium">{c.meta[key]}</dd>
            </div>
          ))}
          {(c.ownership || c.evidence) && (
            <div className="grid gap-4 border-t pt-4 sm:col-span-2 sm:grid-cols-2" style={{ borderColor: "var(--border)" }}>
              {c.ownership && (
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--text-secondary)" }}>
                    {es ? "Autoría" : "Ownership"}
                  </dt>
                  <dd className="mt-1 text-sm font-medium">{c.ownership}</dd>
                </div>
              )}
              {c.evidence && (
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--text-secondary)" }}>
                    {es ? "Evidencia" : "Evidence"}
                  </dt>
                  <dd className="mt-1 text-sm font-medium">{c.evidence}</dd>
                </div>
              )}
            </div>
          )}
        </dl>
        {c.reviewed && (
          <p className="mt-2 text-xs" style={{ color: "var(--text-secondary)" }}>
            {es ? "Última revisión: " : "Last reviewed: "}
            {c.reviewed}
          </p>
        )}

        <section className="mt-14">
          <h2 className={sectionTitle}>{c.contextTitle}</h2>
          <div className="mt-4 space-y-4" style={{ color: "var(--text-secondary)" }}>
            {c.context.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <h2 className={sectionTitle}>{c.decisionsTitle}</h2>
          <ol className="mt-6 space-y-6">
            {c.decisions.map((d, i) => (
              <li
                key={d.title}
                className="rounded-xl border p-5 sm:p-6"
                style={{ backgroundColor: "var(--surface)", borderColor: "var(--border)" }}
              >
                <h3 className="flex items-baseline gap-3 text-lg font-semibold">
                  <span className="font-mono text-sm" style={{ color: "var(--accent-strong)" }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {d.title}
                </h3>
                <dl className="mt-4 space-y-3 text-sm">
                  {(
                    [
                      [c.problemLabel, d.problem],
                      [c.decisionLabel, d.decision],
                      [c.resultLabel, d.result],
                    ] as const
                  ).map(([label, text]) => (
                    <div key={label}>
                      <dt className="font-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--accent-strong)" }}>
                        {label}
                      </dt>
                      <dd className="mt-1" style={{ color: "var(--text-secondary)" }}>
                        {text}
                      </dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ol>
        </section>

        {c.diagram && (
          <section className="mt-14">
            <h2 className={sectionTitle}>{c.diagram.title}</h2>
            <ol className="mt-6 space-y-0">
              {c.diagram.steps.map((st, i, arr) => {
                const color = st.tone === "ok" ? "var(--tone-ok)" : st.tone === "warn" ? "var(--tone-warn)" : st.tone === "muted" ? "var(--text-secondary)" : "var(--accent-strong)";
                return (
                  <li key={st.title} className="relative flex gap-4 pb-6 last:pb-0">
                    {i < arr.length - 1 && (
                      <span aria-hidden className="absolute left-[15px] top-8 bottom-0 w-px" style={{ backgroundColor: "var(--border)" }} />
                    )}
                    <span
                      aria-hidden
                      className="relative z-10 mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-semibold"
                      style={{ borderColor: color, color, backgroundColor: "var(--background)" }}
                    >
                      {i + 1}
                    </span>
                    <div
                      className="min-w-0 flex-1 rounded-xl border p-4"
                      style={{ backgroundColor: "var(--surface)", borderColor: "var(--border)" }}
                    >
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-wider" style={{ color }}>
                        {st.tag}
                      </p>
                      <p className="mt-1 font-semibold">{st.title}</p>
                      <p className="mt-1 text-sm" style={{ color: "var(--text-secondary)" }}>
                        {st.note}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
            <p className="mt-3 text-xs" style={{ color: "var(--text-secondary)" }}>
              {c.diagram.caption}
            </p>
          </section>
        )}

        {c.numbers.length > 0 ? (
        <section className="mt-14">
          <h2 className={sectionTitle}>{c.numbersTitle}</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {c.numbers.map((n) => (
              <div
                key={n.label}
                className="rounded-xl border p-5"
                style={{ backgroundColor: "var(--surface)", borderColor: "var(--border)" }}
              >
                <p className="text-3xl font-bold" style={{ color: "var(--accent-strong)" }}>
                  {n.value}
                </p>
                <p className="mt-2 text-sm" style={{ color: "var(--text-secondary)" }}>
                  {n.label}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs" style={{ color: "var(--text-secondary)" }}>
            {c.numbersNote}
          </p>
        </section>
        ) : null}

        {c.screens.length > 0 ? (
      <section className="mt-14">
            <h2 className={sectionTitle}>{c.screensTitle}</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {c.screens.map((s) => (
                <figure
                  key={s.src}
                  className="scroll-shot overflow-hidden rounded-xl border"
                  style={{ backgroundColor: "var(--surface)", borderColor: "var(--border)" }}
                >
                  <div className="relative aspect-[16/10] w-full">
                    <Image src={s.src} alt={s.alt} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-contain" />
                  </div>
                  <figcaption className="border-t px-4 py-3 text-xs" style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }}>
                    {s.alt}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        ) : (
          c.confidentialNote && (
            <section className="mt-14">
              <p
                className="rounded-xl border p-5 text-sm"
                style={{ backgroundColor: "var(--surface)", borderColor: "var(--border)", color: "var(--text-secondary)" }}
              >
                {c.confidentialNote}
              </p>
            </section>
          )
        )}

        {c.pending.length > 0 && (
          <section className="mt-14">
            <h2 className={sectionTitle}>{c.pendingTitle}</h2>
            <ul className="mt-4 space-y-2" style={{ color: "var(--text-secondary)" }}>
              {c.pending.map((p) => (
                <li key={p} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: "var(--accent)" }} />
                  {p}
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="mt-14 flex flex-col gap-3 sm:flex-row">
          {siteUrl && (
            <a
              href={siteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-white transition-all hover:brightness-110"
              style={{ backgroundColor: "var(--accent-strong)" }}
            >
              {c.ctaSite}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
          <button
            type="button"
            onClick={copyLink}
            aria-live="polite"
            className="inline-flex items-center justify-center gap-2 rounded-lg border px-6 py-3 text-sm font-medium transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            style={{ borderColor: "var(--border)" }}
          >
            {copied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
            {copied ? (es ? "Enlace copiado" : "Link copied") : es ? "Copiar enlace del caso" : "Copy case link"}
          </button>
          <Link
            href="/#contacto"
            className="inline-flex items-center justify-center rounded-lg border px-6 py-3 text-sm font-medium transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            style={{ borderColor: "var(--border)" }}
          >
            {c.ctaContact}
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
