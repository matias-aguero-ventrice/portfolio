"use client";

import { motion } from "framer-motion";
import { LayoutTemplate, Workflow, Database, Plug, ChevronRight, ChevronDown } from "lucide-react";
import { TextScramble } from "@/components/TextScramble";
import { SpotlightCard } from "@/components/SpotlightCard";
import { useI18n } from "@/lib/i18n";

const pad = (n: number) => String(n + 1).padStart(2, "0");
const icons = [LayoutTemplate, Workflow, Database, Plug];

/* "Como construyo": cuatro pasos en fila (de lo que se ve a lo que se conecta), cada uno un bloque con numero, icono y tecnologias. */
export function ProductLayers() {
  const { t } = useI18n();
  const layers = t.layers.items;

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

        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {layers.map((layer, i) => {
            const Icon = icons[i] ?? LayoutTemplate;
            const last = i === layers.length - 1;
            return (
              <motion.li
                key={layer.name}
                className="relative"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
              >
                <SpotlightCard className="group h-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors hover:border-[var(--accent)] sm:p-6">
                  <div className="relative flex h-full flex-col">
                    <div className="flex items-start justify-between">
                      <span
                        className="font-mono text-5xl leading-none font-bold tabular-nums"
                        style={{ color: "var(--accent)", opacity: 0.35 }}
                        aria-hidden="true"
                      >
                        {pad(i)}
                      </span>
                      <span
                        className="grid h-11 w-11 place-items-center rounded-xl border transition-colors group-hover:bg-[color-mix(in_srgb,var(--accent)_14%,transparent)]"
                        style={{ borderColor: "var(--border)", backgroundColor: "var(--background)" }}
                      >
                        <Icon className="h-5 w-5" style={{ color: "var(--accent)" }} aria-hidden="true" />
                      </span>
                    </div>

                    <h3 className="mt-6 text-xl font-semibold" style={{ color: "var(--text-primary)" }}>
                      {layer.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                      {layer.detail}
                    </p>

                    <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                      {layer.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border px-2 py-0.5 text-xs"
                          style={{ borderColor: "var(--border)", backgroundColor: "var(--background)", color: "var(--text-secondary)" }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <span
                      className="absolute inset-x-0 -bottom-5 h-0.5 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100 sm:-bottom-6"
                      style={{ backgroundColor: "var(--accent)" }}
                      aria-hidden="true"
                    />
                  </div>
                </SpotlightCard>

                {/* conector hacia el siguiente paso */}
                {!last && (
                  <span
                    className="absolute -bottom-[18px] left-1/2 z-10 hidden h-6 w-6 -translate-x-1/2 place-items-center rounded-full border max-sm:grid lg:-right-[18px] lg:bottom-auto lg:top-[52px] lg:left-auto lg:grid lg:translate-x-0"
                    style={{ borderColor: "var(--border)", backgroundColor: "var(--background)", color: "var(--accent)" }}
                    aria-hidden="true"
                  >
                    <ChevronDown className="h-3.5 w-3.5 lg:hidden" />
                    <ChevronRight className="hidden h-3.5 w-3.5 lg:block" />
                  </span>
                )}
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
