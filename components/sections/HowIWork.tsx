import Link from "next/link";
import { howIWork, type HowIWorkContent } from "@/lib/how-i-work";

/* Server component: sin JavaScript de hidratacion. Ambos idiomas se renderizan y CSS elige uno. */
function Block({ c }: { c: HowIWorkContent }) {
  return (
    <div className="mx-auto max-w-6xl">
      <h2
        className="mb-3 border-l-[3px] pl-4 text-2xl font-bold tracking-tight sm:text-3xl"
        style={{ borderColor: "var(--accent)", color: "var(--text-primary)" }}
      >
        {c.title}
      </h2>
      <p className="mb-8 max-w-2xl pl-5 text-sm sm:text-base" style={{ color: "var(--text-secondary)" }}>
        {c.intro}
      </p>
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {c.items.map((p, i) => (
          <li
            key={p.title}
            className="flex flex-col rounded-2xl border p-5 sm:p-6"
            style={{ backgroundColor: "var(--surface)", borderColor: "var(--border)" }}
          >
            <span className="font-mono text-sm font-semibold" style={{ color: "var(--accent-strong)" }}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-2 text-lg font-semibold">{p.title}</h3>
            <p className="mt-2 flex-1 text-sm" style={{ color: "var(--text-secondary)" }}>
              {p.text}
            </p>
            <p className="mt-4 text-xs" style={{ color: "var(--text-secondary)" }}>
              {c.seeIn}{" "}
              <Link href={p.href} className="font-semibold underline-offset-2 hover:underline" style={{ color: "var(--accent-strong)" }}>
                {p.caseName} →
              </Link>
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function HowIWork() {
  return (
    <section id="como-trabajo" className="w-full px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
      <div data-l="es" className="contents">
        <Block c={howIWork.es} />
      </div>
      <div data-l="en" className="contents">
        <Block c={howIWork.en} />
      </div>
    </section>
  );
}
