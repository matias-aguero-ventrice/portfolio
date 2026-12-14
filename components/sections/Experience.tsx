import { Briefcase, MapPin, Calendar } from "lucide-react";
import { TextScramble } from "@/components/TextScramble";
import { SpotlightCard } from "@/components/SpotlightCard";
import { Bilingual } from "@/components/Bilingual";

/* Bento: la experiencia actual destaca (4 de 6 columnas) y el resto se reparte en bloques de 2.
   Server component: ambos idiomas se renderizan y CSS elige uno. */
export function Experience() {
  return (
    <section id="experiencia" className="w-full px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
      <Bilingual>
        {(t) => (
          <div className="mx-auto max-w-6xl">
            <h2
              className="reveal mb-10 border-l-[3px] pl-4 text-2xl font-bold tracking-tight sm:text-3xl"
              style={{ borderColor: "var(--accent)", color: "var(--text-primary)" }}
            >
              <TextScramble text={t.experience.title} />
            </h2>

            <div className="grid gap-4 lg:grid-cols-6">
              {t.experience.entries.map((exp, i) => {
                const featured = i === 0;
                return (
                  <div key={i} className={`reveal ${featured ? "lg:col-span-4" : "lg:col-span-2"}`}>
                    <SpotlightCard className="h-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
                      <article className="relative flex h-full flex-col">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs tabular-nums" style={{ color: "var(--accent)" }}>
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--accent)" }}>
                            <Briefcase className="h-3.5 w-3.5 shrink-0" />
                            {exp.company}
                          </span>
                        </div>

                        <h3 className={`mt-3 font-bold ${featured ? "text-xl sm:text-2xl" : "text-lg"}`} style={{ color: "var(--text-primary)" }}>
                          {exp.role}
                        </h3>

                        <div className="mt-3 flex flex-wrap gap-2 text-xs" style={{ color: "var(--text-secondary)" }}>
                          <span className="inline-flex items-center gap-1.5 rounded-md border px-2 py-1" style={{ borderColor: "var(--border)" }}>
                            <Calendar className="h-3.5 w-3.5 shrink-0" />{exp.period}
                          </span>
                          <span className="inline-flex items-center gap-1.5 rounded-md border px-2 py-1" style={{ borderColor: "var(--border)" }}>
                            <MapPin className="h-3.5 w-3.5 shrink-0" />{exp.modality}
                          </span>
                        </div>

                        <ul className={`mt-5 mb-5 gap-x-8 space-y-2.5 ${featured ? "lg:columns-2" : ""}`}>
                          {exp.achievements.map((achievement, j) => (
                            <li key={j} className="flex break-inside-avoid items-start gap-2.5 text-sm" style={{ color: "var(--text-secondary)" }}>
                              <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: "var(--accent)" }} />
                              {achievement}
                            </li>
                          ))}
                        </ul>

                        <div className="mt-auto border-t pt-4" style={{ borderColor: "var(--border)" }}>
                          <div className="flex flex-wrap gap-1.5">
                            {exp.tags.map((tag) => (
                              <span key={tag} className="rounded-md px-2 py-0.5 text-xs" style={{ backgroundColor: "var(--background)", color: "var(--text-secondary)" }}>{tag}</span>
                            ))}
                          </div>
                        </div>
                      </article>
                    </SpotlightCard>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </Bilingual>
    </section>
  );
}
