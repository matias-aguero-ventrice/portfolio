import type { Metadata } from "next";
import { AdminRecommendations } from "@/components/AdminRecommendations";

export const metadata: Metadata = {
  title: "Panel de recomendaciones",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <AdminRecommendations />;
}
