"use client";

import { LazyMotion, domAnimation } from "framer-motion";
import type { ReactNode } from "react";

/* Carga solo las funciones de animacion que se usan (sin arrastre ni layout): menos JavaScript que `motion` completo.
   Los componentes importan `m` (alias `motion`) en lugar de `motion`. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <LazyMotion features={domAnimation}>{children}</LazyMotion>;
}
