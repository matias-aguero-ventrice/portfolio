import type { Metadata } from "next";
import { CaseStudy } from "@/components/CaseStudy";
import { misuperCase } from "@/lib/misuper-case";

export const metadata: Metadata = {
  title: "MiSUPER — Caso de estudio | Matías Agüero Ventrice",
  description:
    "Caso de estudio de MiSUPER: un sistema de gestión para comercios de barrio que sigue vendiendo sin internet. Decisiones de diseño, problemas y resultados.",
  alternates: { canonical: "https://www.matiasaguero.dev/proyectos/misuper" },
};

export default function MiSuperCasePage() {
  return <CaseStudy content={misuperCase} siteUrl="https://www.misuper.ar" />;
}
