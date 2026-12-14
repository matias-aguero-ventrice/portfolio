import { Quote } from "lucide-react";
import { TextScramble } from "@/components/TextScramble";
import { Bilingual } from "@/components/Bilingual";
import { translations } from "@/lib/translations";

/* Server component: sin JavaScript de hidratacion. Ambos idiomas se renderizan y CSS elige uno. */
export function Testimonials() {
  if (translations.es.testimonials.items.length === 0) return null;

  return (
    <section className="w-full px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
      <Bilingual>
        {(t) => (
          <div className="mx-auto max-w-4xl">
            <h2
              className="reveal mb-10 border-l-[3px] pl-4 text-2xl font-bold tracking-tight sm:text-3xl"
              style={{ borderColor: "var(--accent)", color: "var(--text-primary)" }}
            >
              <TextScramble text={t.testimonials.title} />
            </h2>

            <div className="grid gap-5 sm:grid-cols-2">
              {t.testimonials.items.map((item, i) => (
                <blockquote
                  key={i}
                  className="reveal border-glow-hover rounded-xl border p-6"
                  style={{ backgroundColor: "var(--surface)", borderColor: "var(--border)" }}
                >
                  <Quote className="mb-3 h-5 w-5" style={{ color: "var(--accent)" }} />
                  <p className="text-sm leading-relaxed italic" style={{ color: "var(--text-secondary)" }}>
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <div className="mt-4 border-t pt-3" style={{ borderColor: "var(--border)" }}>
                    <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                      {item.author}
                    </p>
                    <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                      {item.role}
                    </p>
                  </div>
                </blockquote>
              ))}
            </div>
          </div>
        )}
      </Bilingual>
    </section>
  );
}
