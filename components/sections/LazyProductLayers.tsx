"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

/* "Como construyo" es pesado (animaciones + previews) y queda lejos del primer pantallazo:
   su codigo se descarga recien cuando el visitante se acerca a la seccion. El marcador reserva el alto. */
const ProductLayers = dynamic(() => import("./ProductLayers").then((m) => m.ProductLayers), {
  ssr: false,
  loading: () => <div className="min-h-[820px] w-full sm:min-h-[760px]" aria-hidden="true" />,
});

export function LazyProductLayers() {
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

  if (show) return <ProductLayers />;
  return <div ref={ref} id="capas" className="min-h-[820px] w-full sm:min-h-[760px]" aria-hidden="true" />;
}
