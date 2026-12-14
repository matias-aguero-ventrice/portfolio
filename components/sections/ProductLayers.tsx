"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { TextScramble } from "@/components/TextScramble";
import { useI18n } from "@/lib/i18n";

const pad = (n: number) => String(n + 1).padStart(2, "0");


/* Detalle dibujado sobre cada losa: una pista visual de lo que cubre cada capa */
function SlabArt({ kind, active }: { kind: number; active: boolean }) {
  const c = active ? "var(--accent)" : "var(--text-secondary)";
  const o = active ? 0.9 : 0.35;
  const line = { backgroundColor: c, opacity: o } as const;
  if (kind === 0) {
    /* Interfaz: maqueta (barra, tarjetas, texto) */
    return (
      <div className="absolute inset-x-[8%] top-[14%] bottom-[38%] flex flex-col gap-[6%]">
        <div className="h-[10%] w-full rounded-[2px]" style={line} />
        <div className="flex h-[34%] gap-[5%]">
          <div className="w-[30%] rounded-[2px] border" style={{ borderColor: c, opacity: o }} />
          <div className="flex-1 rounded-[2px] border" style={{ borderColor: c, opacity: o }} />
        </div>
        <div className="h-[6%] w-[70%] rounded-[2px]" style={line} />
        <div className="h-[6%] w-[45%] rounded-[2px]" style={line} />
      </div>
    );
  }
  if (kind === 1) {
    /* Logica: nodos conectados */
    return (
      <div className="absolute inset-x-[8%] top-[14%] bottom-[38%]">
        <div className="absolute top-[22%] left-[8%] h-[2px] w-[84%]" style={line} />
        <div className="absolute top-[22%] left-[48%] h-[48%] w-[2px]" style={line} />
        {[["8%", "22%"], ["48%", "22%"], ["90%", "22%"], ["48%", "70%"]].map(([l, t], i) => (
          <span key={i} className="absolute h-[14%] w-[8%] -translate-x-1/2 -translate-y-1/2 rounded-[2px] border"
            style={{ left: l, top: t, borderColor: c, backgroundColor: i === 1 && active ? c : "transparent", opacity: Math.min(1, o + 0.1) }} />
        ))}
      </div>
    );
  }
  if (kind === 2) {
    /* Datos: tabla con filas */
    return (
      <div className="absolute inset-x-[8%] top-[14%] bottom-[38%] flex flex-col justify-between">
        {[0, 1, 2, 3].map((r) => (
          <div key={r} className="flex h-[16%] items-center gap-[4%] border-b" style={{ borderColor: c, opacity: o }}>
            <span className="h-[50%] w-[14%] rounded-[2px]" style={{ backgroundColor: c }} />
            <span className="h-[50%] w-[30%] rounded-[2px]" style={{ backgroundColor: c, opacity: 0.6 }} />
            <span className="h-[50%] flex-1 rounded-[2px]" style={{ backgroundColor: c, opacity: 0.3 }} />
          </div>
        ))}
      </div>
    );
  }
  /* Integraciones: puertos conectados */
  return (
    <div className="absolute inset-x-[8%] top-[14%] bottom-[38%]">
      <div className="absolute top-1/2 left-[6%] h-[2px] w-[88%] -translate-y-1/2" style={line} />
      {[6, 35, 65, 94].map((l, i) => (
        <span key={i} className="absolute top-1/2 h-[22%] w-[11%] -translate-x-1/2 -translate-y-1/2 rounded-full border"
          style={{ left: `${l}%`, borderColor: c, backgroundColor: i === 2 && active ? c : "var(--surface)", opacity: Math.min(1, o + 0.1) }} />
      ))}
    </div>
  );
}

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
            className="flex flex-col overflow-hidden rounded-2xl border sm:col-span-2 lg:col-span-2 lg:row-span-2"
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
              className="relative min-h-[340px] flex-1 overflow-hidden"
              aria-hidden="true"
              style={{
                backgroundImage:
                  "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
                backgroundSize: "28px 28px",
                backgroundPosition: "-1px -1px",
              }}
            >
              <div
                className="absolute inset-0"
                style={{ background: "radial-gradient(ellipse at 50% 55%, color-mix(in srgb, var(--accent) 18%, transparent), transparent 65%)" }}
              />
              {/* marcas de esquina estilo plano tecnico */}
              {["top-2 left-2 border-t border-l", "top-2 right-2 border-t border-r", "bottom-2 left-2 border-b border-l", "bottom-2 right-2 border-b border-r"].map((pos) => (
                <span key={pos} className={`absolute h-3 w-3 ${pos}`} style={{ borderColor: "var(--accent)", opacity: 0.6 }} />
              ))}
              <div className="absolute inset-0 grid place-items-center pt-[16%] [perspective:1100px]">
                <div
                  className="relative h-[30%] w-[62%] min-w-[180px] [--zs:34px] [transform-style:preserve-3d] lg:h-[28%] lg:w-[70%] lg:[--zs:40px]"
                  style={{ transform: "rotateX(58deg) rotateZ(-34deg)" }}
                >
                  {/* sombra de contacto en el piso */}
                  <div
                    className="absolute inset-0 rounded-md"
                    style={{
                      transform: "translateZ(-14px) scale(1.06)",
                      background: "radial-gradient(ellipse, color-mix(in srgb, var(--accent) 22%, transparent), transparent 70%)",
                      filter: "blur(10px)",
                    }}
                  />
                  {layers.map((layer, i) => {
                    const isActive = i === active;
                    const steps = layers.length - 1 - i;
                    return (
                      <div
                        key={layer.name}
                        className="absolute inset-0 rounded-md border transition-all duration-500"
                        style={{
                          transform: `translateZ(calc(var(--zs) * ${steps} + ${isActive ? 14 : 0}px))`,
                          borderColor: isActive ? "var(--accent)" : "var(--border)",
                          backgroundColor: isActive
                            ? "color-mix(in srgb, var(--accent) 18%, var(--surface))"
                            : "color-mix(in srgb, var(--surface) 90%, transparent)",
                          boxShadow: isActive ? "0 0 32px color-mix(in srgb, var(--accent) 40%, transparent)" : "none",
                        }}
                      >
                        <SlabArt kind={i} active={isActive} />
                        <span
                          className="absolute top-1.5 left-2.5 font-mono text-[9px] tracking-[0.18em]"
                          style={{ color: isActive ? "var(--accent)" : "var(--text-secondary)" }}
                        >
                          {pad(i)}
                        </span>
                        <span
                          className="absolute bottom-1.5 left-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] sm:text-[11px]"
                          style={{ color: isActive ? "var(--accent)" : "var(--text-primary)", opacity: isActive ? 1 : 0.75 }}
                        >
                          {layer.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Detalle de la capa activa */}
            <div className="border-t p-4 sm:p-5" style={{ borderColor: "var(--border)" }} aria-live="polite">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em]" style={{ color: "var(--accent)" }}>
                {pad(active)} / {t.layers.active}
              </p>
              <h3 className="mt-1 text-lg font-semibold" style={{ color: "var(--text-primary)" }}>{current.name}</h3>
              <p className="mt-1 text-sm" style={{ color: "var(--text-secondary)" }}>{current.detail}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {current.tags.map((tag) => (
                  <span key={tag} className="rounded-md px-2 py-0.5 text-xs" style={{ backgroundColor: "var(--background)", color: "var(--text-secondary)" }}>{tag}</span>
                ))}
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
