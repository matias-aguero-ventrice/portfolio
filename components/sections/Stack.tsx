"use client";

import { motion } from "framer-motion";
import { stackCategories } from "@/lib/data";
import { iconMap } from "@/lib/icons";
import { SimpleIcon } from "@/components/SimpleIcon";
import { TextScramble } from "@/components/TextScramble";
import { SpotlightCard } from "@/components/SpotlightCard";
import { useI18n } from "@/lib/i18n";

/* Bento: Frontend destaca (4 columnas), el resto se reparte en filas de 6 columnas en desktop.
   Orden desktop: Frontend, Base de datos / Backend, Herramientas, IA. */
const bento = [
  { span: "sm:col-span-2 lg:col-span-4", order: "lg:order-1", featured: true },
  { span: "lg:col-span-2", order: "lg:order-3", featured: false },
  { span: "lg:col-span-2", order: "lg:order-2", featured: false },
  { span: "lg:col-span-2", order: "lg:order-4", featured: false },
  { span: "lg:col-span-2", order: "lg:order-5", featured: false },
];

export function Stack() {
  const { t } = useI18n();
  return (
    <section id="stack" className="w-full px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          className="mb-10 border-l-[3px] pl-4 text-2xl font-bold tracking-tight sm:text-3xl"
          style={{ borderColor: "var(--accent)", color: "var(--text-primary)" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <TextScramble text={t.stack.title} />
        </motion.h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {stackCategories.map((category, catIndex) => {
            const cfg = bento[catIndex] ?? { span: "lg:col-span-2", order: "", featured: false };
            return (
              <motion.div
                key={category.title}
                className={`${cfg.span} ${cfg.order}`}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: catIndex * 0.08 }}
              >
                <SpotlightCard className="h-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
                  <div className="relative">
                    <div className="mb-4 flex items-baseline justify-between gap-3">
                      <h3
                        className="text-xs font-semibold uppercase tracking-widest"
                        style={{ color: "var(--accent)" }}
                      >
                        {t.stack.categories[catIndex] || category.title}
                      </h3>
                      <span
                        className="font-mono text-xs tabular-nums"
                        style={{ color: "var(--text-secondary)" }}
                        aria-hidden="true"
                      >
                        {String(category.items.length).padStart(2, "0")}
                      </span>
                    </div>

                    <div className={`flex flex-wrap ${cfg.featured ? "gap-3" : "gap-2"}`}>
                      {category.items.map((item) => {
                        const icon = item.iconSlug ? iconMap[item.iconSlug] : undefined;
                        return (
                          <span
                            key={item.name}
                            className={`border-glow-hover inline-flex items-center rounded-lg border transition-transform hover:-translate-y-0.5 ${
                              cfg.featured ? "gap-2 px-3.5 py-2.5 text-base" : "gap-1.5 px-2.5 py-1.5 text-sm"
                            }`}
                            style={{ borderColor: "var(--border)", color: "var(--text-primary)" }}
                          >
                            {icon && (
                              <SimpleIcon
                                path={icon.path}
                                hex={icon.hex}
                                title={icon.title}
                                className={cfg.featured ? "h-5 w-5" : "h-3.5 w-3.5"}
                              />
                            )}
                            {item.name}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
