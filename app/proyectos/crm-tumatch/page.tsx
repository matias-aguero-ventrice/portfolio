import type { Metadata } from "next";
import { CaseStudy } from "@/components/CaseStudy";
import { crmCase } from "@/lib/crm-case";

export const metadata: Metadata = {
  title: "CRM TuMatch / Orkezto — Caso de estudio | Matías Agüero Ventrice",
  description:
    "Caso de estudio del CRM inmobiliario TuMatch / Orkezto: una base de código para dos marcas y muchas oficinas, seguridad por fila, migración desde Google Sheets y embudo por propiedad.",
  alternates: { canonical: "https://www.matiasaguero.dev/proyectos/crm-tumatch" },
};

export default function CrmCasePage() {
  return <CaseStudy content={crmCase} />;
}
