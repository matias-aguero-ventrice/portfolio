"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, X } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { decisionsRoom } from "@/lib/decisions-room";

/* Sala de decisiones: situaciones reales de producto. El visitante elige, ve la respuesta del
   producto y el caso donde se explica. Sin datos reales ni estado persistente. */
export function DecisionRoom() {
  const { locale } = useI18n();
  const c = decisionsRoom[locale];
  const total = c.scenarios.length;
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [hits, setHits] = useState(0);
  const [done, setDone] = useState(false);

  const s = c.scenarios[step];
  const answered = picked !== null;

  function choose(i: number) {
    if (answered) return;
    setPicked(i);
    if (i === s.answer) setHits((h) => h + 1);
  }
  function next() {
    if (step + 1 >= total) {
      setDone(true);
      return;
    }
    setStep(step + 1);
    setPicked(null);
  }
  function restart() {
    setStep(0);
    setPicked(null);
    setHits(0);
    setDone(false);
  }

  const card = { backgroundColor: "var(--surface)", borderColor: "var(--border)" } as const;
  const mono = "font-mono text-[11px] font-semibold uppercase tracking-wider";

  return (
    <section id="sala" className="w-full px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <h2
          className="mb-3 border-l-[3px] pl-4 text-2xl font-bold tracking-tight sm:text-3xl"
          style={{ borderColor: "var(--accent)", color: "var(--text-primary)" }}
        >
          {c.title}
        </h2>
        <p className="mb-8 pl-5 text-sm sm:text-base" style={{ color: "var(--text-secondary)" }}>
          {c.intro}
        </p>

        <div className="rounded-2xl border p-5 sm:p-7" style={card}>
          {done ? (
            <div className="text-center">
              <p className={mono} style={{ color: "var(--accent-strong)" }}>
                {c.doneTitle}
              </p>
              <p className="mx-auto mt-3 max-w-md text-lg font-semibold">{c.doneText(hits, total)}</p>
              <button
                type="button"
                onClick={restart}
                className="mt-6 inline-flex items-center rounded-lg border px-5 py-2.5 text-sm font-medium transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                style={{ borderColor: "var(--border)" }}
              >
                {c.restart}
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between gap-3">
                <p className={mono} style={{ color: "var(--accent-strong)" }}>
                  {c.progress(step + 1, total)} · {s.product}
                </p>
                <div className="flex gap-1.5" aria-hidden>
                  {c.scenarios.map((_, i) => (
                    <span
                      key={i}
                      className="h-1.5 w-6 rounded-full"
                      style={{ backgroundColor: i <= step ? "var(--accent)" : "var(--border)" }}
                    />
                  ))}
                </div>
              </div>

              <h3 className="mt-4 text-lg font-semibold sm:text-xl">{s.question}</h3>
              {!answered && (
                <p className="mt-1 text-xs" style={{ color: "var(--text-secondary)" }}>
                  {c.pickHint}
                </p>
              )}

              <ul className="mt-5 space-y-3">
                {s.options.map((o, i) => {
                  const isAnswer = i === s.answer;
                  const isPicked = i === picked;
                  const border = !answered ? "var(--border)" : isAnswer ? "var(--tone-ok)" : isPicked ? "var(--tone-warn)" : "var(--border)";
                  return (
                    <li key={o.label}>
                      <button
                        type="button"
                        onClick={() => choose(i)}
                        disabled={answered}
                        aria-pressed={isPicked}
                        className="w-full rounded-xl border p-4 text-left text-sm transition-colors enabled:hover:border-[var(--accent)] disabled:cursor-default"
                        style={{ borderColor: border, backgroundColor: "var(--background)", opacity: answered && !isAnswer && !isPicked ? 0.7 : 1 }}
                      >
                        <span className="flex items-start gap-3">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border font-mono text-[11px]" style={{ borderColor: border }}>
                            {answered && isAnswer ? <Check className="h-3 w-3" style={{ color: "var(--tone-ok)" }} /> : answered && isPicked ? <X className="h-3 w-3" style={{ color: "var(--tone-warn)" }} /> : String.fromCharCode(65 + i)}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="font-medium">{o.label}</span>
                            {answered && (isAnswer || isPicked) && (
                              <span className="mt-2 block" style={{ color: "var(--text-secondary)" }}>
                                <span className={`${mono} mr-2`} style={{ color: isAnswer ? "var(--tone-ok)" : "var(--tone-warn)" }}>
                                  {isAnswer ? c.isIt : c.notIt}
                                </span>
                                {o.verdict}
                              </span>
                            )}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div aria-live="polite">
                {answered && (
                  <div className="mt-5 border-t pt-5" style={{ borderColor: "var(--border)" }}>
                    <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                      {s.why}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={next}
                        className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white transition-all hover:brightness-110"
                        style={{ backgroundColor: "var(--accent-strong)" }}
                      >
                        {step + 1 >= total ? c.finish : c.next}
                        <ArrowRight className="h-4 w-4" />
                      </button>
                      <Link href={s.href} className="text-sm font-semibold transition-colors hover:underline" style={{ color: "var(--accent-strong)" }}>
                        {c.seeCase} →
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
        <p className="mt-3 pl-1 text-xs" style={{ color: "var(--text-secondary)" }}>
          {c.note}
        </p>
      </div>
    </section>
  );
}
