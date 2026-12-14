"use client";

import { useEffect, useState, type ReactNode } from "react";

/* Monta a los hijos cuando el navegador esta ocioso (o al primer gesto del usuario, o tras 7 s como maximo).
   Mantiene fuera del camino critico lo que no hace falta para el primer render. */
export function Defer({ children, timeout = 7000 }: { children: ReactNode; timeout?: number }) {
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

    const hasRic = typeof window.requestIdleCallback === "function";
    const id = hasRic ? window.requestIdleCallback(go, { timeout }) : window.setTimeout(go, 1200);

    return () => {
      events.forEach((e) => window.removeEventListener(e, go));
      if (hasRic) window.cancelIdleCallback(id);
      else window.clearTimeout(id);
    };
  }, [timeout]);

  return ready ? <>{children}</> : null;
}
