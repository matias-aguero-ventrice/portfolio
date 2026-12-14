"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { TextScramble } from "@/components/TextScramble";
import { useI18n } from "@/lib/i18n";

const pad = (n: number) => String(n + 1).padStart(2, "0");

/* Panel "capas del producto": pila isometrica con pestañas, al estilo de ficha tecnica */
export function ProductLayers() {
  const { t } = useI18n();
  const layers = t.layers.items;
  const [active, setActive] = useState(0);
  const current = layers[active];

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
        <p className="mb-8 max-w-2xl pl-5 text-sm sm:text-base" style={{ color: "var(--text-secondary)" }}>
          {t.layers.intro}
        </p>

        {/* Bento: pila isometrica (2/6, dos filas) + las cuatro capas visibles a la vez (2/6 c/u) */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          <motion.div
            className="overflow-hidden rounded-2xl border sm:col-span-2 lg:col-span-2 lg:row-span-2"
            style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
          >
            <div
              className="flex items-center justify-between border-b px-4 py-3 font-mono text-[10px] uppercase tracking-[0.14em]"
              style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }}
            >
              <span>{t.layers.kicker}</span>
              <span style={{ color: "var(--accent)" }}>{pad(active)} / {current.name}</span>
            </div>
            <div
              className="relative aspect-[4/3] overflow-hidden lg:aspect-auto lg:h-[calc(100%-45px)] lg:min-h-[300px]"
              aria-hidden="true"
              style={{
                backgroundImage:
                  "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
                backgroundSize: "36px 36px",
                backgroundPosition: "-1px -1px",
              }}
            >
              <div
                className="absolute inset-0"
                style={{ background: "radial-gradient(ellipse at 40% 50%, color-mix(in srgb, var(--accent) 14%, transparent), transparent 60%)" }}
              />
              <div className="absolute inset-0 grid place-items-center [perspective:1100px]">
                <div
                  className="relative h-[34%] w-[50%] min-w-[150px] [--zs:30px] [transform-style:preserve-3d] lg:h-[26%] lg:w-[56%] lg:[--zs:44px]"
                  style={{ transform: "rotateX(58deg) rotateZ(-34deg)" }}
                >
                  {layers.map((layer, i) => {
                    const isActive = i === active;
                    const steps = layers.length - 1 - i;
                    return (
                      <div
                        key={layer.name}
                        className="absolute inset-0 rounded-md border transition-all duration-500"
                        style={{
                          transform: `translateZ(calc(var(--zs) * ${steps} + ${isActive ? 12 : 0}px))`,
                          borderColor: isActive ? "var(--accent)" : "var(--border)",
                          backgroundColor: isActive
                            ? "color-mix(in srgb, var(--accent) 16%, var(--surface))"
                            : "color-mix(in srgb, var(--surface) 88%, transparent)",
                          boxShadow: isActive ? "0 0 28px color-mix(in srgb, var(--accent) 35%, transparent)" : "none",
                        }}
                      >
                        <span
                          className="absolute bottom-1.5 left-3 font-mono text-[9px] uppercase tracking-[0.2em] sm:text-[10px]"
                          style={{ color: isActive ? "var(--accent)" : "var(--text-secondary)" }}
                        >
                          {layer.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>

          {layers.map((layer, i) => {
            const isActive = i === active;
            return (
              <motion.article
                key={layer.name}
                tabIndex={0}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className="rounded-2xl border p-5 transition-colors sm:p-6 lg:col-span-2"
                style={{
                  borderColor: isActive ? "var(--accent)" : "var(--border)",
                  backgroundColor: isActive
                    ? "color-mix(in srgb, var(--accent) 7%, var(--surface))"
                    : "var(--surface)",
                }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.14em]" style={{ color: "var(--accent)" }}>
                  {pad(i)}
                </p>
                <h3 className="mt-1 text-xl font-semibold" style={{ color: "var(--text-primary)" }}>{layer.name}</h3>
                <p className="mt-2 text-sm" style={{ color: "var(--text-secondary)" }}>{layer.detail}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {layer.tags.map((tag) => (
                    <span key={tag} className="rounded-md px-2 py-0.5 text-xs" style={{ backgroundColor: "var(--background)", color: "var(--text-secondary)" }}>{tag}</span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
