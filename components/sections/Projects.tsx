"use client";

import Link from "next/link";
import { m as motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { TiltCard } from "@/components/TiltCard";
import { ProjectCarousel } from "@/components/ProjectCarousel";
import { SpotlightCard } from "@/components/SpotlightCard";
import { TextScramble } from "@/components/TextScramble";
import { useI18n } from "@/lib/i18n";

const badgeColors = {
  green: "bg-green-500/10 text-green-500 dark:bg-green-500/15 dark:text-green-400",
  orange: "bg-orange-500/10 text-orange-600 dark:bg-orange-500/15 dark:text-orange-400",
  zinc: "bg-zinc-500/10 text-zinc-600 dark:bg-zinc-500/15 dark:text-zinc-400",
} as const;

type ProjectData = {
  title: string;
  subtitle: string;
  description: string;
  role: string;
  pill?: string;
  highlights?: string[];
  badge: { text: string; color: "green" | "orange" | "zinc" };
  metrics?: { label: string; value: string }[];
  tags: string[];
  footer?: string;
  link?: { text: string; url: string };
  caseLink?: { text: string; href: string };
  featured?: {
    label: string;
    highlights: string[];
    slides: { src: string; alt: string }[];
    prevLabel: string;
    nextLabel: string;
    liveLabel: string;
  };
};

/* Rol y stack con etiquetas mono en mayusculas, al estilo de ficha tecnica */
function RolYStack({ role, roleLabel, tags }: { role: string; roleLabel: string; tags: string[] }) {
  const labelStyle = { color: "var(--text-secondary)" } as const;
  return (
    <>
      <div className="border-t pt-3" style={{ borderColor: "var(--border)" }}>
        <p className="font-mono text-[10px] uppercase tracking-[0.14em]" style={labelStyle}>{roleLabel}</p>
        <p className="mt-1 text-xs font-medium" style={{ color: "var(--text-primary)" }}>{role}</p>
      </div>
      <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em]" style={labelStyle}>Stack</p>
      <div className="mt-1.5 flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <span key={tag} className="rounded-md px-2 py-0.5 text-xs" style={{ backgroundColor: "var(--background)", color: "var(--text-secondary)" }}>{tag}</span>
        ))}
      </div>
    </>
  );
}

export function Projects() {
  const { t, locale } = useI18n();

  /* Construimos las cards desde las traducciones */
  const projects: ProjectData[] = [
    {
      title: "MiSUPER",
      subtitle: t.projects.misuper.subtitle,
      description: t.projects.misuper.description,
      role: t.projects.misuper.role,
      badge: { text: t.projects.badges.production, color: "green" },
      tags: ["Next.js", "React Native / Expo", "TypeScript", "Supabase / PostgreSQL", "Mercado Pago", "ARCA", "Playwright"],
      link: { text: t.projects.misuper.viewSite, url: "https://www.misuper.ar" },
      caseLink: { text: t.projects.misuper.viewCase, href: "/proyectos/misuper" },
      featured: {
        label: t.projects.misuper.featured,
        highlights: t.projects.misuper.highlights,
        slides: ["inicio", "pos", "caja", "inventario", "proveedor-pedidos", "proveedor-whatsapp", "tienda"].map((name, i) => ({
          src: `/misuper/${name}.webp`,
          alt: t.projects.misuper.slides[i],
        })),
        prevLabel: t.projects.misuper.prev,
        nextLabel: t.projects.misuper.next,
        liveLabel: t.projects.misuper.live,
      },
    },
    {
      title: "CRM TuMatch",
      subtitle: t.projects.crm.subtitle,
      description: t.projects.crm.description,
      role: t.projects.crm.role,
      pill: t.projects.crm.featured,
      highlights: t.projects.crm.highlights,
      badge: { text: t.projects.badges.production, color: "green" },
      metrics: [
        { label: t.projects.crm.metrics.sales, value: "+40%" },
      ],
      tags: ["Next.js", "TypeScript", "Supabase", "APIs REST"],
      caseLink: { text: t.projects.misuper.viewCase, href: "/proyectos/crm-tumatch" },
      footer: t.projects.confidential,
    },
    {
      title: "Integraciones Numinap",
      subtitle: t.projects.numinapIntegration.subtitle,
      description: t.projects.numinapIntegration.description,
      role: t.projects.numinapIntegration.role,
      badge: { text: t.projects.badges.production, color: "green" },
      tags: ["Next.js", "Supabase", "APIs REST", "Product Strategy"],
      caseLink: { text: t.projects.misuper.viewCase, href: "/proyectos/numinap" },
      footer: t.projects.confidential,
    },
    {
      title: "Orvyt",
      subtitle: t.projects.orvyt.subtitle,
      description: t.projects.orvyt.description,
      role: t.projects.orvyt.role,
      badge: { text: t.projects.badges.production, color: "green" },
      tags: ["Next.js", "TypeScript", "Supabase", "Stripe", "MercadoPago"],
      caseLink: { text: t.projects.misuper.viewCase, href: "/proyectos/orvyt" },
      footer: t.projects.confidential,
    },
    {
      title: "Propital Codebase",
      subtitle: t.projects.propital.subtitle,
      description: t.projects.propital.description,
      role: t.projects.propital.role,
      badge: { text: t.projects.badges.production, color: "green" },
      tags: ["Python", "TypeScript", "Supabase", "AWS", "Claude Code"],
      caseLink: { text: t.projects.misuper.viewCase, href: "/proyectos/propital" },
      footer: t.projects.confidential,
    },
    {
      title: "Made In 3D",
      subtitle: t.projects.made3d.subtitle,
      description: t.projects.made3d.description,
      role: t.projects.made3d.role,
      badge: { text: t.projects.badges.startup, color: "orange" },
      tags: ["3D Design", "Production", "Marketing"],
    },
    {
      title: "Portfolio",
      subtitle: t.projects.site.subtitle,
      description: t.projects.site.description,
      role: t.projects.site.role,
      badge: { text: t.projects.badges.openSource, color: "zinc" },
      tags: ["Next.js", "TypeScript", "Tailwind", "shadcn/ui"],
      link: { text: t.projects.viewCode, url: "https://github.com/matias-aguero-ventrice/portfolio" },
    },
  ];

  return (
    <section id="proyectos" className="w-full px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          className="mb-10 border-l-[3px] pl-4 text-2xl font-bold tracking-tight sm:text-3xl"
          style={{ borderColor: "var(--accent)", color: "var(--text-primary)" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <TextScramble text={t.projects.title} />
        </motion.h2>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {projects.map((project, i) => (
            <TiltCard key={project.title} disabled={!!project.featured} className={`h-full ${project.featured ? "sm:col-span-2 lg:col-span-6" : project.metrics ? "lg:col-span-2 lg:row-span-2" : i <= 3 ? "lg:col-span-4" : "lg:col-span-2"}`}>
            <SpotlightCard className="h-full">
            <motion.article
              className="border-glow-hover group relative flex h-full flex-col overflow-hidden rounded-xl border p-5 sm:p-6"
              style={{ backgroundColor: "var(--surface)", borderColor: "var(--border)" }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              {project.featured ? (
                <div className="grid gap-6 lg:grid-cols-5">
                  <div className="lg:col-span-3">
                    <ProjectCarousel
                      slides={project.featured.slides}
                      prevLabel={project.featured.prevLabel}
                      nextLabel={project.featured.nextLabel}
                      liveLabel={project.featured.liveLabel}
                    />
                  </div>
                  <div className="flex flex-col lg:col-span-2">
                    <span className="mb-3 w-fit rounded-full border px-2.5 py-0.5 text-xs font-medium" style={{ borderColor: "var(--accent)", color: "var(--accent)" }}>
                      {project.featured.label}
                    </span>
                    <div className="mb-4 flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-lg font-semibold" style={{ color: "var(--text-primary)" }}>{project.title}</h3>
                        <p className="mt-0.5 text-sm" style={{ color: "var(--text-secondary)" }}>{project.subtitle}</p>
                      </div>
                      <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${badgeColors[project.badge.color]}`}>
                        {project.badge.text}
                      </span>
                    </div>

                    <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{project.description}</p>
                    <ul className="mt-4 space-y-2 text-sm" style={{ color: "var(--text-primary)" }}>
                      {project.featured.highlights.map((line) => (
                        <li key={line} className="flex gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: "var(--accent)" }} />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-5">
                      <RolYStack role={project.role} roleLabel={t.projects.roleLabel} tags={project.tags} />
                    </div>
                    {(project.caseLink || project.link) && (
                      <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 border-t pt-3" style={{ borderColor: "var(--border)" }}>
                        {project.caseLink && (
                          <Link href={project.caseLink.href} className="inline-flex items-center gap-1 text-sm font-semibold transition-colors hover:text-[var(--accent)]" style={{ color: "var(--accent)" }}>
                            {project.caseLink.text}
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        )}
                        {project.link && (
                          <a href={project.link.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-medium transition-colors hover:text-[var(--accent)]" style={{ color: "var(--text-primary)" }}>
                            {project.link.text}
                            <ArrowRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <>
              {project.pill && (
                <span className="mb-3 w-fit rounded-full border px-2.5 py-0.5 text-xs font-medium" style={{ borderColor: "var(--accent)", color: "var(--accent)" }}>
                  {project.pill}
                </span>
              )}
              <div className="mb-4 flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-lg font-semibold" style={{ color: "var(--text-primary)" }}>{project.title}</h3>
                  <p className="mt-0.5 text-sm" style={{ color: "var(--text-secondary)" }}>{project.subtitle}</p>
                </div>
                <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${badgeColors[project.badge.color]}`}>
                  {project.badge.text}
                </span>
              </div>

              <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>{project.description}</p>

              {project.metrics && (
                <div className="mt-5 grid gap-3 rounded-lg border p-3" style={{ gridTemplateColumns: `repeat(${project.metrics.length}, minmax(0, 1fr))`, borderColor: "var(--border)", backgroundColor: "var(--background)" }}>
                  {project.metrics.map((metric, _i, all) => (
                    <div key={metric.label} className="text-center">
                      <AnimatedCounter value={metric.value} className={`block font-mono font-bold ${all.length === 1 ? "text-2xl sm:text-3xl" : "text-base sm:text-lg"}`} style={{ color: "var(--accent)" }} />
                      <p className="text-[11px] leading-tight" style={{ color: "var(--text-secondary)" }}>{metric.label}</p>
                    </div>
                  ))}
                </div>
              )}

              {project.highlights && (
                <ul className="mt-4 space-y-2 text-sm" style={{ color: "var(--text-primary)" }}>
                  {project.highlights.map((line) => (
                    <li key={line} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: "var(--accent)" }} />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-auto pt-5">
                <RolYStack role={project.role} roleLabel={t.projects.roleLabel} tags={project.tags} />
              </div>

              {project.footer && (
                <p className="mt-3 border-t pt-3 text-xs italic" style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }}>{project.footer}</p>
              )}
              {project.caseLink && (
                <Link href={project.caseLink.href} className="mt-3 inline-flex items-center gap-1 border-t pt-3 text-sm font-semibold transition-colors hover:text-[var(--accent)]" style={{ borderColor: "var(--border)", color: "var(--accent)" }}>
                  {project.caseLink.text}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
              {project.link && (
                <a href={project.link.url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 border-t pt-3 text-sm font-medium transition-colors hover:text-[var(--accent)]" style={{ borderColor: "var(--border)", color: "var(--text-primary)" }}>
                  {project.link.text}
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              )}
                </>
              )}
            </motion.article>
            </SpotlightCard>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
