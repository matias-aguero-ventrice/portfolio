"use client";

import { useEffect } from "react";
import { smoothScrollTo } from "@/lib/scroll";

/* Los links internos (#seccion) calculan el destino al hacer clic. Si en el camino se monta una seccion
   diferida, la pagina cambia de alto y el scroll frena antes. Cuando el scroll se queda quieto, esto revisa
   si llego y, si no, completa el tramo. Se cancela apenas el visitante mueve la pagina. */
export function AnchorSettle() {
  useEffect(() => {
    let timer: ReturnType<typeof setInterval> | undefined;
    const stop = () => {
      if (timer) clearInterval(timer);
      timer = undefined;
    };

    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.('a[href^="#"]');
      const id = link?.getAttribute("href")?.slice(1);
      if (!id) return;
      stop();

      let last = window.scrollY;
      let still = 0;
      let tries = 0;
      const started = performance.now();
      timer = setInterval(() => {
        const el = document.getElementById(id); // se busca cada vez: el marcador diferido se reemplaza
        if (!el || performance.now() - started > 8000) return stop();
        still = Math.abs(window.scrollY - last) < 1 ? still + 1 : 0;
        last = window.scrollY;
        if (still < 3) return;
        still = 0;

        const gap = el.getBoundingClientRect().top - parseFloat(getComputedStyle(el).scrollMarginTop || "0");
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const arrived = Math.abs(gap) < 4 || (gap > 0 && window.scrollY >= max - 2);
        if (arrived || tries >= 4) return stop();
        tries += 1;
        smoothScrollTo(el);
      }, 100);
    };

    const gestures = ["wheel", "touchmove", "keydown"] as const;
    document.addEventListener("click", onClick);
    gestures.forEach((g) => window.addEventListener(g, stop, { passive: true }));
    return () => {
      stop();
      document.removeEventListener("click", onClick);
      gestures.forEach((g) => window.removeEventListener(g, stop));
    };
  }, []);

  return null;
}
