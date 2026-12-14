import type { Metadata } from "next";
import { CaseStudy } from "@/components/CaseStudy";
import { propitalCase } from "@/lib/propital-case";

export const metadata: Metadata = {
  title: "Propital Codebase — Caso de estudio | Matías Agüero Ventrice",
  description:
    "Caso de estudio del monorepo de Grupo Propital: un flujo de cambios con revisión independiente, guardas para agentes de IA, contratos de prueba compartidos y una política clara para las migraciones de base de datos.",
  alternates: { canonical: "https://www.matiasaguero.dev/proyectos/propital" },
};

export default function PropitalCasePage() {
  return <CaseStudy content={propitalCase} />;
}
