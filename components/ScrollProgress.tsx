"use client";

import { m as motion, useScroll, useSpring } from "framer-motion";

/* Barra naranja finita que muestra el progreso de scroll */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      data-chrome className="fixed top-0 right-0 left-0 z-[60] h-[2px] origin-left"
      style={{
        scaleX,
        backgroundColor: "var(--accent)",
      }}
    />
  );
}
