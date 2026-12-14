import type { Metadata } from "next";
import { Changelog } from "@/components/Changelog";

export const metadata: Metadata = {
  title: "Novedades | Matías Agüero Ventrice",
  description: "Registro de cambios y calidad medida (Lighthouse) de este sitio, con fechas.",
  alternates: { canonical: "https://www.matiasaguero.dev/novedades" },
};

export default function NovedadesPage() {
  return <Changelog />;
}
