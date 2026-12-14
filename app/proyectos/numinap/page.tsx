import type { Metadata } from "next";
import { CaseStudy } from "@/components/CaseStudy";
import { numinapCase } from "@/lib/numinap-case";

export const metadata: Metadata = {
  title: "Numinap — Caso de estudio | Matías Agüero Ventrice",
  description:
    "Caso de estudio de Numinap, una app de decisiones financieras personales: conversión de monedas sin inventar tasas, un índice de salud financiera consistente en tres plataformas, un asesor con IA sin poder de borrado e integración con Propirent.",
  alternates: { canonical: "https://www.matiasaguero.dev/proyectos/numinap" },
};

export default function NuminapCasePage() {
  return <CaseStudy content={numinapCase} />;
}
