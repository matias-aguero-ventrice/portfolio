import type { Metadata } from "next";
import { RecommendForm } from "@/components/RecommendForm";

export const metadata: Metadata = {
  title: "Dejame una recomendación | Matías Agüero Ventrice",
  description: "Si trabajamos juntos, dejame una recomendación. La reviso antes de publicarla.",
  alternates: { canonical: "https://www.matiasaguero.dev/recomendar" },
  robots: { index: false, follow: true },
};

/* Enlace para compartir. Admite ?de=Nombre&rol=Cargo para precompletar. */
export default async function RecomendarPage({ searchParams }: { searchParams: Promise<{ de?: string; rol?: string }> }) {
  const q = await searchParams;
  return <RecommendForm prefillName={(q.de ?? "").slice(0, 120)} prefillRole={(q.rol ?? "").slice(0, 160)} />;
}
