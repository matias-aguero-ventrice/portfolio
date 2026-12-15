"use client";

import { Cinema } from "@/components/cinema/Cinema";
import { softwareCinema } from "@/lib/software-cinema";

export function SoftwareCinema() {
  return <Cinema id="software" asset="software" content={softwareCinema} immersive />;
}
