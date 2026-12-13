import type { Metadata } from "next";
import { MiSuperCase } from "@/components/MiSuperCase";

export const metadata: Metadata = {
  title: "MiSUPER — Caso de estudio | Matías Agüero Ventrice",
  description:
    "Caso de estudio de MiSUPER: un sistema de gestión para comercios de barrio que sigue vendiendo sin internet. Decisiones de diseño, problemas y resultados.",
  alternates: { canonical: "https://matiasaguero.dev/proyectos/misuper" },
};

export default function MiSuperCasePage() {
  return <MiSuperCase />;
}
