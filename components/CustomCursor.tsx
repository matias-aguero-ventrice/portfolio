"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const INTERACTIVE = 'a, button, [role="button"], summary, label[for], select, input[type="submit"], input[type="checkbox"], [data-cursor="hover"]';
const TEXT_FIELD = 'input:not([type="submit"]):not([type="checkbox"]), textarea';

/* Aro con inercia que sigue al mouse. Crece sobre elementos clicables y se achica al hacer click.
   Solo con mouse (no touch) y sin "reducir movimiento". Conserva el cursor nativo. */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [state, setState] = useState<"idle" | "hover" | "text" | "down">("idle");
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 450, damping: 36, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 450, damping: 36, mass: 0.4 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    setEnabled(true);

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const t = e.target as Element | null;
      if (t?.closest(TEXT_FIELD)) setState((s) => (s === "down" ? s : "text"));
      else if (t?.closest(INTERACTIVE)) setState((s) => (s === "down" ? s : "hover"));
      else setState((s) => (s === "down" ? s : "idle"));
    };
    const down = () => setState("down");
    const up = () => setState("idle");
    const leave = () => setVisible(false);

    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    document.documentElement.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, [x, y]);

  if (!enabled) return null;

  const scale = state === "hover" ? 1.9 : state === "down" ? 0.7 : state === "text" ? 0.4 : 1;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[300]"
      style={{ x: sx, y: sy, opacity: visible ? 1 : 0, transition: "opacity 0.2s" }}
    >
      <motion.div
        className="-ml-4 -mt-4 h-8 w-8 rounded-full border"
        animate={{
          scale,
          backgroundColor: state === "hover" ? "rgba(234,88,12,0.12)" : "rgba(234,88,12,0)",
        }}
        transition={{ type: "spring", stiffness: 380, damping: 26 }}
        style={{ borderColor: "var(--accent)" }}
      />
    </motion.div>
  );
}
