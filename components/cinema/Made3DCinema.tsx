"use client";

import { Cinema } from "@/components/cinema/Cinema";
import { made3dCinema } from "@/lib/made3d-cinema";

export function Made3DCinema() {
  return <Cinema id="made-in-3d" asset="made3d" content={made3dCinema} />;
}
