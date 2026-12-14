import type { Metadata } from "next";
import { CaseStudy } from "@/components/CaseStudy";
import { orvytCase } from "@/lib/orvyt-case";

export const metadata: Metadata = {
  title: "Orvyt — Caso de estudio | Matías Agüero Ventrice",
  description:
    "Caso de estudio de Orvyt, una plataforma inmobiliaria multi-tenant para Latinoamérica: aislamiento por fila en la base de datos, cobros por webhook con idempotencia, asistente de WhatsApp con IA y migraciones verificadas en CI.",
  alternates: { canonical: "https://www.matiasaguero.dev/proyectos/orvyt" },
};

export default function OrvytCasePage() {
  return <CaseStudy content={orvytCase} />;
}
