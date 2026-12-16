"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { m as motion, AnimatePresence } from "framer-motion";
import { Play, Square } from "lucide-react";
import { smoothScrollTo } from "@/lib/scroll";

/* Cada paso: seccion y tiempo de permanencia. Las secciones "cine" se recorren
   despacio, a ritmo de lectura, para que se vean los capitulos del video. */
type Step = { sel: string; hold: number; cine?: boolean };
const CINE_MS = 12000;
const steps: Step[] = [
  { sel: "#software", hold: 1400 + CINE_MS + 600, cine: true },
  { sel: "#inicio", hold: 4000 },
  { sel: "#sobre-mi", hold: 3500 },
  { sel: "#proyectos", hold: 3500 },
  { sel: "#made-in-3d", hold: 1400 + CINE_MS + 600, cine: true },
  { sel: "#stack", hold: 3500 },
  { sel: "#experiencia", hold: 3500 },
  { sel: "#educacion", hold: 3500 },
  { sel: "#contacto", hold: 3500 },
];

/* Scroll lineal (velocidad constante) hasta una posicion, en ms */
function scrollLinear(y: number, ms: number, rafRef: { current: number }) {
  const lenis = window.__lenis;
  if (lenis) {
    lenis.scrollTo(y, { duration: ms / 1000, easing: (t: number) => t });
    return;
  }
  const from = window.scrollY;
  const t0 = performance.now();
  const tick = (now: number) => {
    const k = Math.min(1, (now - t0) / ms);
    window.scrollTo(0, from + (y - from) * k);
    if (k < 1) rafRef.current = requestAnimationFrame(tick);
  };
  rafRef.current = requestAnimationFrame(tick);
}

/* Modo presentación: auto-scroll suave por las secciones */
export function PresentationMode() {
  const [running, setRunning] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(null);
  const rafRef = useRef(0);
  const cineTimer = useRef<ReturnType<typeof setTimeout>>(null);

  const run = useCallback((index: number) => {
    if (index >= steps.length) {
      setRunning(false);
      smoothScrollTo(0);
      return;
    }
    const step = steps[index];
    const el = document.querySelector<HTMLElement>(step.sel);
    if (el) {
      smoothScrollTo(el);
      if (step.cine) {
        // espera a llegar al inicio del visor y lo recorre a velocidad constante
        cineTimer.current = setTimeout(() => {
          const top = el.getBoundingClientRect().top + window.scrollY;
          scrollLinear(top + el.offsetHeight - window.innerHeight, CINE_MS, rafRef);
        }, 1400);
      }
    }
    timeoutRef.current = setTimeout(() => run(index + 1), step.hold);
  }, []);

  const start = () => {
    if (running) return;
    setRunning(true);
    smoothScrollTo(0);
    timeoutRef.current = setTimeout(() => run(0), 1000);
  };

  /* Permite iniciar la presentacion desde otros componentes (por ejemplo la intro) */
  const startRef = useRef(start);
  startRef.current = start;
  useEffect(() => {
    const w = window as unknown as { __presentPending?: boolean };
    const on = () => {
      w.__presentPending = false;
      startRef.current();
    };
    if (w.__presentPending) on();
    window.addEventListener("presentation:start", on);
    return () => window.removeEventListener("presentation:start", on);
  }, []);
  useEffect(() => {
    if (running) document.documentElement.dataset.presenting = "on";
    else delete document.documentElement.dataset.presenting;
    return () => {
      delete document.documentElement.dataset.presenting;
    };
  }, [running]);

  const stop = () => {
    setRunning(false);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (cineTimer.current) clearTimeout(cineTimer.current);
    cancelAnimationFrame(rafRef.current);
    const lenis = window.__lenis;
    if (lenis) lenis.scrollTo(window.scrollY, { immediate: true });
  };

  /* Si el visitante toma el control (rueda, toque o teclado), la presentacion se detiene */
  const stopRef = useRef(stop);
  stopRef.current = stop;
  useEffect(() => {
    if (!running) return;
    const halt = () => stopRef.current();
    const evs = ["wheel", "touchstart", "keydown"] as const;
    evs.forEach((e) => window.addEventListener(e, halt, { passive: true }));
    return () => evs.forEach((e) => window.removeEventListener(e, halt));
  }, [running]);

  return (
    <AnimatePresence>
      <motion.button
        onClick={running ? stop : start}
        {...(running ? {} : { "data-chrome": "" })} className="fixed right-5 bottom-20 z-50 hidden rounded-full border p-3 shadow-lg transition-colors hover:border-[var(--accent)] sm:flex"
        style={{ backgroundColor: "var(--surface)", borderColor: "var(--border)" }}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.05 }}
        aria-label={running ? "Detener presentación" : "Modo presentación"}
        title={running ? "Detener presentación" : "Modo presentación"}
      >
        {running ? (
          <Square className="h-4 w-4" style={{ color: "var(--accent)" }} />
        ) : (
          <Play className="h-4 w-4" style={{ color: "var(--accent)" }} />
        )}
      </motion.button>
    </AnimatePresence>
  );
}
