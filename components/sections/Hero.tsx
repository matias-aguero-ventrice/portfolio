"use client";

import Image from "next/image";
import { m as motion } from "framer-motion";
import { MapPin, Github, Linkedin, Mail, Download, ChevronDown } from "lucide-react";
import { MagneticButton } from "@/components/MagneticButton";
import { GridBackground } from "@/components/GridBackground";
import { SpotlightCard } from "@/components/SpotlightCard";
import { useI18n } from "@/lib/i18n";
import { personalInfo } from "@/lib/data";

/* Colores de marca para hover de iconos sociales */
const socialBrandColors: Record<string, string> = {
  GitHub: "var(--text-primary)",
  LinkedIn: "#0A66C2",
  Email: "var(--accent)",
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 100, damping: 20 },
  },
};

/* Bloques con LCP (foto y nombre): se deslizan pero no parten invisibles (opacity 0 retrasaba su render) */
const slideUp = {
  hidden: { y: 20 },
  visible: {
    y: 0,
    transition: { type: "spring" as const, stiffness: 100, damping: 20 },
  },
};

const stagger = {
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

export function Hero() {
  const { t, locale } = useI18n();
  return (
    <section id="inicio" className="relative flex min-h-svh w-full items-center overflow-hidden px-4 pt-16 pb-12 sm:px-6 lg:px-8">
      {/* Grid interactivo de fondo */}
      <div className="pointer-events-auto absolute inset-0 hidden md:block">
        <GridBackground />
      </div>

      {/* Glow decorativo de fondo */}
      <div
        className="scroll-drift pointer-events-none absolute top-[50svh] left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{
          width: "min(600px, 80vw)",
          height: "min(600px, 80vw)",
          background: "radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)",
        }}
      />

      <motion.div
        className="scroll-hero-out relative mx-auto grid w-full max-w-6xl gap-4 md:grid-cols-6"
        initial="hidden"
        animate="visible"
        variants={stagger}
      >
        {/* Bloque foto + disponibilidad (2/6, ocupa dos filas) */}
        <motion.div className="md:col-span-2 md:row-span-2" variants={slideUp}>
          <SpotlightCard className="h-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-6">
            <div className="relative flex h-full flex-col items-center justify-center gap-3 text-center sm:gap-5">
              <div className="accent-glow relative h-[128px] w-[128px] overflow-hidden rounded-full sm:h-[200px] sm:w-[200px] md:h-[240px] md:w-[240px]"
                style={{ border: "3px solid var(--accent)" }}
              >
                <Image
                  src="/profile.png"
                  alt={`Foto de ${personalInfo.displayName}`}
                  fill
                  className="object-cover"
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 640px) 128px, (max-width: 768px) 200px, 240px"
                />
              </div>
              <div className="flex flex-col items-center gap-2">
                <span className="flex items-center gap-1.5 text-sm" style={{ color: "var(--text-secondary)" }}>
                  <MapPin className="h-4 w-4 shrink-0" />
                  {t.hero.location}
                </span>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Bloque principal: nombre, titular y CTAs (4/6) */}
        <motion.div className="md:col-span-4" variants={slideUp}>
          <SpotlightCard className="h-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
            <div className="relative flex h-full flex-col items-center text-center md:items-start md:text-left">
              <h1
                className="animated-gradient text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl"
              >
                {personalInfo.displayName}
              </h1>

              <p className="mt-4 text-xl font-semibold sm:text-2xl" style={{ color: "var(--text-primary)" }}>
                {t.hero.headline}
              </p>

              <p className="mt-2 text-base sm:text-lg" style={{ color: "var(--text-secondary)" }}>
                {t.hero.subHeadline}{" "}
                {t.hero.creatorOf}{" "}
                <a
                  href="https://misuper.ar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold underline underline-offset-4 transition-colors hover:text-[var(--accent)]"
                  style={{ color: "var(--text-primary)" }}
                >
                  MiSUPER
                </a>
                .
              </p>

              <div className="mt-6 sm:mt-8 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row">
                <MagneticButton className="w-full sm:w-auto">
                  <a
                    href="#proyectos"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-white transition-all hover:brightness-110 sm:w-auto"
                    style={{ backgroundColor: "var(--accent-strong)" }}
                  >
                    {t.hero.ctaProjects}
                  </a>
                </MagneticButton>
                <MagneticButton className="w-full sm:w-auto">
                  <a
                    href={locale === "en" ? "/cv-en.pdf" : "/cv.pdf"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-glow-hover inline-flex w-full items-center justify-center gap-2 rounded-lg border px-6 py-3 text-sm font-medium transition-colors sm:w-auto"
                    style={{ borderColor: "var(--border)", color: "var(--text-primary)" }}
                  >
                    <Download className="h-4 w-4" />
                    {t.hero.cta2}
                  </a>
                </MagneticButton>
                <a
                  href="#contacto"
                  className="border-glow-hover inline-flex w-full items-center justify-center rounded-lg border px-6 py-3 text-sm font-medium transition-colors sm:w-auto"
                  style={{ borderColor: "var(--border)", color: "var(--text-primary)" }}
                >
                  {t.hero.cta1}
                </a>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Tres bloques de enlaces (GitHub, LinkedIn, Email) */}
        <motion.div className="grid grid-cols-3 gap-4 md:col-span-4" variants={fadeUp}>
          {[
            { icon: Github, href: personalInfo.githubUrl, label: "GitHub", external: true },
            { icon: Linkedin, href: personalInfo.linkedinUrl, label: "LinkedIn", external: true },
            { icon: Mail, href: `mailto:${personalInfo.email}`, label: "Email", external: false },
          ].map(({ icon: Icon, href, label, external }) => (
            <a
              key={label}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              aria-label={label}
              className="border-glow-hover group flex flex-col items-center justify-center gap-2 rounded-2xl border p-4 transition-colors sm:p-5"
              style={{ backgroundColor: "var(--surface)", borderColor: "var(--border)", color: "var(--text-secondary)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = socialBrandColors[label])}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-secondary)")}
            >
              <Icon className="h-6 w-6" />
              <span className="text-xs font-medium">{label}</span>
            </a>
          ))}
        </motion.div>
      </motion.div>

      {/* Indicador de scroll */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <a href="#sobre-mi" aria-label="Scroll hacia abajo">
          <ChevronDown
            className="h-5 w-5 animate-bounce"
            style={{ color: "var(--text-secondary)" }}
          />
        </a>
      </motion.div>
    </section>
  );
}
