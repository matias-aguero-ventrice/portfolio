"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

/* "Sala de decisiones" queda lejos del primer pantallazo:
   su codigo se descarga recien cuando el visitante se acerca a la seccion. El marcador reserva el alto. */
const DecisionRoom = dynamic(() => import("./DecisionRoom").then((m) => m.DecisionRoom), {
  ssr: false,
  loading: () => <div className="min-h-[640px] w-full" aria-hidden="true" />,
});

export function LazyDecisionRoom() {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setShow(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: "900px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  if (show) return <DecisionRoom />;
  return <div ref={ref} id="sala" className="min-h-[640px] w-full" aria-hidden="true" />;
}
