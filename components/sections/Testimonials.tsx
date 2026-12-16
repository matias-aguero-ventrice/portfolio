import Link from "next/link";
import { Quote } from "lucide-react";
import { TextScramble } from "@/components/TextScramble";
import { SpotlightCard } from "@/components/SpotlightCard";
import { Bilingual } from "@/components/Bilingual";
import { translations } from "@/lib/translations";
import { getApproved } from "@/lib/recommendations-store";

/* Server component: sin JavaScript de hidratacion. Ambos idiomas se renderizan y CSS elige uno. */
export async function Testimonials() {
  const approved = await getApproved();
  if (translations.es.testimonials.items.length === 0 && approved.length === 0) return null;

  return (
    <section className="w-full px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
      <Bilingual>
        {(t) => (
          <div className="mx-auto max-w-6xl">
            <h2
              className="reveal mb-10 border-l-[3px] pl-4 text-2xl font-bold tracking-tight sm:text-3xl"
              style={{ borderColor: "var(--accent)", color: "var(--text-primary)" }}
            >
              <TextScramble text={t.testimonials.title} />
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ...t.testimonials.items,
                ...approved.map((a) => ({ quote: t === translations.en ? a.en : a.es, author: a.author, role: a.role })),
              ].map((item, i) => (
                <div key={i} className="reveal">
                  <SpotlightCard className="h-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7">
                    <blockquote className="relative flex h-full flex-col">
                      <Quote className="mb-4 h-6 w-6" style={{ color: "var(--accent)" }} />
                      <p className="mb-5 text-[15px] leading-relaxed italic" style={{ color: "var(--text-secondary)" }}>
                        &ldquo;{item.quote}&rdquo;
                      </p>
                      <div className="mt-auto border-t pt-4" style={{ borderColor: "var(--border)" }}>
                        <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                          {item.author}
                        </p>
                        <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                          {item.role}
                        </p>
                      </div>
                    </blockquote>
                  </SpotlightCard>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm" style={{ color: "var(--text-secondary)" }}>
              {t.testimonials.cta}{" "}
              <Link href="/recomendar" className="font-medium underline-offset-2 hover:underline" style={{ color: "var(--accent)" }}>
                {t.testimonials.ctaLink} →
              </Link>
            </p>
          </div>
        )}
      </Bilingual>
    </section>
  );
}
