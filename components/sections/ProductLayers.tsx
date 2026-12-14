"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { LayoutTemplate, Workflow, Database, Plug, Check, ChevronLeft, ChevronRight } from "lucide-react";
import { TextScramble } from "@/components/TextScramble";
import { useI18n } from "@/lib/i18n";
import { LayerPreview } from "./LayerPreviews";

const pad = (n: number) => String(n + 1).padStart(2, "0");
const icons = [LayoutTemplate, Workflow, Database, Plug];
const AUTOPLAY_MS = 4200;

/* "Como construyo": el producto se arma por partes. Al entrar en pantalla avanza solo, capa por capa;
   si el usuario toca algo, pasa a modo manual. */
export function ProductLayers() {
  const { t, locale } = useI18n();
  const layers = t.layers.items;
  const total = layers.length;
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!inView || !auto || reduce) return;
    if (active >= total - 1) return;
    const id = setTimeout(() => setActive((a) => Math.min(a + 1, total - 1)), AUTOPLAY_MS);
    return () => clearTimeout(id);
  }, [inView, auto, reduce, active, total]);

  const go = (i: number) => {
    setAuto(false);
    setActive(Math.max(0, Math.min(total - 1, i)));
  };

  const current = layers[active];
  const Icon = icons[active] ?? LayoutTemplate;

  return (
    <section id="capas" className="w-full px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          className="mb-3 border-l-[3px] pl-4 text-2xl font-bold tracking-tight sm:text-3xl"
          style={{ borderColor: "var(--accent)", color: "var(--text-primary)" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <TextScramble text={t.layers.title} />
        </motion.h2>
        <p className="mb-10 max-w-2xl pl-5 text-sm sm:text-base" style={{ color: "var(--text-secondary)" }}>
          {t.layers.intro}
        </p>

        <motion.div
          ref={ref}
          className="grid overflow-hidden rounded-2xl border lg:grid-cols-5"
          style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
        >
          {/* Pasos: la linea se llena a medida que se construye */}
          <div className="border-b p-5 sm:p-6 lg:col-span-2 lg:border-r lg:border-b-0" style={{ borderColor: "var(--border)" }}>
            <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.14em]" style={{ color: "var(--text-secondary)" }}>
              {t.layers.kicker}
            </p>
            <div role="tablist" aria-label={t.layers.kicker} className="relative">
              <span className="absolute top-4 bottom-4 left-[19px] w-px" style={{ backgroundColor: "var(--border)" }} aria-hidden="true" />
              <motion.span
                className="absolute top-4 left-[19px] w-px origin-top"
                style={{ backgroundColor: "var(--accent)", height: "calc(100% - 2rem)" }}
                animate={{ scaleY: active / (total - 1) }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                aria-hidden="true"
              />
              <ul className="space-y-2">
                {layers.map((layer, i) => {
                  const done = i < active;
                  const isActive = i === active;
                  const StepIcon = icons[i] ?? LayoutTemplate;
                  return (
                    <li key={layer.name}>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => go(i)}
                        className="relative flex w-full items-center gap-4 rounded-xl p-1.5 pr-3 text-left transition-colors hover:bg-[color-mix(in_srgb,var(--accent)_6%,transparent)]"
                        style={{ backgroundColor: isActive ? "color-mix(in srgb, var(--accent) 9%, transparent)" : undefined }}
                      >
                        <span
                          className="relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-colors"
                          style={{
                            borderColor: isActive || done ? "var(--accent)" : "var(--border)",
                            backgroundColor: done ? "var(--accent)" : "var(--surface)",
                            color: done ? "var(--background)" : isActive ? "var(--accent)" : "var(--text-secondary)",
                            borderStyle: !isActive && !done ? "dashed" : "solid",
                          }}
                        >
                          {done ? <Check className="h-4 w-4" aria-hidden="true" /> : <StepIcon className="h-4 w-4" aria-hidden="true" />}
                        </span>
                        <span className="min-w-0">
                          <span className="block font-mono text-[10px] tracking-[0.14em]" style={{ color: isActive || done ? "var(--accent)" : "var(--text-secondary)" }}>
                            {pad(i)}
                          </span>
                          <span
                            className="block text-base font-semibold"
                            style={{ color: isActive ? "var(--text-primary)" : done ? "var(--text-primary)" : "var(--text-secondary)" }}
                          >
                            {layer.name}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Detalle de la parte activa */}
          <div className="relative flex min-h-[520px] flex-col p-5 sm:p-8 lg:col-span-3" aria-live="polite">
            <div
              className="pointer-events-none absolute top-0 right-0 h-64 w-64 translate-x-1/4 -translate-y-1/4"
              style={{ background: "radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)" }}
              aria-hidden="true"
            />
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                className="relative flex flex-1 flex-col"
                initial={reduce ? false : { opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduce ? undefined : { opacity: 0, x: -24 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-start justify-between">
                  <span className="font-mono text-4xl leading-none font-bold tabular-nums" style={{ color: "var(--accent)", opacity: 0.35 }} aria-hidden="true">
                    {pad(active)}
                  </span>
                  <span className="grid h-12 w-12 place-items-center rounded-xl border" style={{ borderColor: "var(--border)", backgroundColor: "var(--background)" }}>
                    <Icon className="h-6 w-6" style={{ color: "var(--accent)" }} aria-hidden="true" />
                  </span>
                </div>

                <h3 className="mt-4 text-2xl font-bold sm:text-3xl" style={{ color: "var(--text-primary)" }}>{current.name}</h3>
                <p className="mt-3 max-w-lg text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>{current.detail}</p>

                <LayerPreview index={active} locale={locale === "es" ? "es" : "en"} />

                <div className="mt-5 flex flex-wrap gap-2">
                  {current.tags.map((tag, k) => (
                    <motion.span
                      key={tag}
                      className="rounded-lg border px-3 py-1 text-sm"
                      style={{ borderColor: "var(--border)", backgroundColor: "var(--background)", color: "var(--text-primary)" }}
                      initial={reduce ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.15 + k * 0.07 }}
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Avance: cuanto del producto ya esta armado */}
            <div className="relative mt-8 flex items-center gap-4">
              <div className="flex flex-1 gap-1.5" aria-hidden="true">
                {layers.map((l, i) => (
                  <span
                    key={l.name}
                    className="h-1.5 flex-1 rounded-full transition-colors duration-500"
                    style={{ backgroundColor: i <= active ? "var(--accent)" : "var(--border)" }}
                  />
                ))}
              </div>
              <span className="font-mono text-xs tabular-nums" style={{ color: "var(--text-secondary)" }}>
                {active + 1} / {total}
              </span>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => go(active - 1)}
                  disabled={active === 0}
                  aria-label={locale === "es" ? "Anterior" : "Previous"}
                  className="grid h-9 w-9 place-items-center rounded-lg border transition-colors hover:border-[var(--accent)] disabled:opacity-30"
                  style={{ borderColor: "var(--border)", color: "var(--text-primary)" }}
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => go(active + 1)}
                  disabled={active === total - 1}
                  aria-label={locale === "es" ? "Siguiente" : "Next"}
                  className="grid h-9 w-9 place-items-center rounded-lg border transition-colors hover:border-[var(--accent)] disabled:opacity-30"
                  style={{ borderColor: "var(--border)", color: "var(--text-primary)" }}
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
