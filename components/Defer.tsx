"use client";

import { useEffect, useState, type ReactNode } from "react";

/* Monta a los hijos cuando el navegador esta ocioso (o al primer gesto del usuario, o tras 6 s como maximo).
   Mantiene fuera del camino critico lo que no hace falta para el primer render. */
export function Defer({ children, delay = 6000 }: { children: ReactNode; delay?: number }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let done = false;
    const go = () => {
      if (done) return;
      done = true;
      setReady(true);
    };
    const events = ["pointerdown", "keydown", "scroll", "touchstart"] as const;
    events.forEach((e) => window.addEventListener(e, go, { once: true, passive: true }));

    /* Espera real (setTimeout) y recien despues usa el momento ocioso del navegador.
       requestIdleCallback solo no sirve: se dispara apenas hay un hueco, mucho antes. */
    const timer = window.setTimeout(() => {
      if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(go);
      else go();
    }, delay);

    return () => {
      events.forEach((e) => window.removeEventListener(e, go));
      window.clearTimeout(timer);
    };
  }, [delay]);

  return ready ? <>{children}</> : null;
}
