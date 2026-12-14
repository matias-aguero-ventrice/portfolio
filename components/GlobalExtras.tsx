"use client";

import dynamic from "next/dynamic";
import { Defer } from "@/components/Defer";

/* Efectos globales que no afectan el primer render: se cargan despues, en un chunk aparte. */
const SmoothScroll = dynamic(() => import("@/components/SmoothScroll").then((m) => m.SmoothScroll), { ssr: false });

export function GlobalExtras() {
  return (
    <Defer>
      <SmoothScroll />
    </Defer>
  );
}
