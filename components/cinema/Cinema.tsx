"use client";

import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/lib/i18n";
import type { CinemaContent } from "@/lib/made3d-cinema";

const TOP = 64; // barra de navegacion (px)
const AMBER = "#f5a524";

/* Recorrido tipo "visor": el video avanza y retrocede con el scroll. */
export function Cinema({ id, asset, content }: { id: string; asset: string; content: Record<"es" | "en", CinemaContent> }) {
  const { locale } = useI18n();
  const c = content[locale];
  const total = c.chapters.length;
  const acts = total + 1; // los capitulos + el cierre

  const wrap = useRef<HTMLDivElement>(null);
  const stick = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const playhead = useRef<HTMLDivElement>(null);
  const target = useRef(0); // progreso del video deseado (0..1)
  const [act, setAct] = useState(0);
  const [load, setLoad] = useState(false);
  const [reduced, setReduced] = useState<boolean | null>(null);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  /* El video se baja recien cuando el visitante se acerca */
  useEffect(() => {
    const el = wrap.current;
    if (!el || reduced !== false) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setLoad(true);
          io.disconnect();
        }
      },
      { rootMargin: "900px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  useEffect(() => {
    const el = wrap.current;
    const st = stick.current;
    if (!el || !st || reduced !== false) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const span = Math.max(r.height - st.offsetHeight, 1);
      const p = Math.min(1, Math.max(0, (TOP - r.top) / span));
      setAct((prev) => {
        const a = Math.min(acts - 1, Math.floor(p * acts));
        return prev === a ? prev : a;
      });
      target.current = Math.min(1, p / (total / acts)); // el video recorre los capitulos y se queda en el ultimo cuadro
      if (playhead.current) playhead.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [acts, total, reduced]);

  /* Suaviza el salto de tiempo del video para que no se sienta a tirones */
  useEffect(() => {
    const v = video.current;
    if (!v || !load || reduced !== false) return;
    let raf = 0;
    let cur = 0;
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(v);
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible || document.hidden || !v.duration || v.seeking) return;
      cur += (target.current - cur) * 0.18;
      const t = Math.min(v.duration - 0.05, cur * v.duration);
      if (Math.abs(v.currentTime - t) > 0.01) v.currentTime = t;
    };
    loop();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [load, reduced]);

  const closing = act === total;
  const ch = c.chapters[Math.min(act, total - 1)];

  /* Sin animaciones: solo la toma inicial con el texto de cierre */
  if (reduced) {
    return (
      <section id={id} className="w-full px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/cine/${asset}-poster.webp`} alt={c.alt} width={1280} height={720} loading="lazy" decoding="async" className="w-full rounded-2xl" />
          <h2 className="mt-5 text-2xl font-bold">{c.closing.title}</h2>
          <p className="mt-1 text-sm" style={{ color: "var(--text-secondary)" }}>{c.closing.text}</p>
        </div>
      </section>
    );
  }

  return (
    <section id={id} className="w-full" style={{ backgroundColor: "#07070a" }}>
      <div ref={wrap} style={{ height: `calc(100svh + 60svh * ${acts})` }}>
        <div ref={stick} className="sticky overflow-hidden" style={{ top: TOP, height: `calc(100svh - ${TOP}px)`, color: "#f4f4f5" }}>
          {/* Toma */}
          <div className="absolute inset-x-0 top-12 flex justify-center" style={{ height: "calc(100% - 230px)" }}>
            <div className="relative h-full max-w-[96vw] overflow-hidden" style={{ aspectRatio: "16 / 9", boxShadow: "0 0 0 1px #27272a, 0 30px 90px rgba(0,0,0,.7)" }}>
              <video
                ref={video}
                className="absolute inset-0 h-full w-full object-cover"
                muted
                playsInline
                preload={load ? "auto" : "none"}
                poster={`/cine/${asset}-poster.webp`}
                aria-label={c.alt}
                style={{ opacity: closing ? 0.3 : 1, filter: closing ? "blur(3px)" : "none", transition: "opacity 600ms ease, filter 600ms ease" }}
              >
                {load && <source src={`/cine/${asset}.webm`} type="video/webm" />}
                {load && <source src={`/cine/${asset}.mp4`} type="video/mp4" />}
              </video>
              <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(120% 100% at 50% 50%, transparent 55%, rgba(0,0,0,.5) 100%)" }} />
              {["left-3 top-3 border-l-2 border-t-2", "right-3 top-3 border-r-2 border-t-2", "left-3 bottom-3 border-l-2 border-b-2", "right-3 bottom-3 border-r-2 border-b-2"].map((cls) => (
                <span key={cls} aria-hidden="true" className={`pointer-events-none absolute h-5 w-5 ${cls}`} style={{ borderColor: AMBER }} />
              ))}
            </div>
          </div>

          {/* Cabecera del visor */}
          <div aria-hidden="true" className="absolute inset-x-0 top-0 flex items-center justify-between px-4 pt-4 font-mono text-[11px] uppercase tracking-[0.16em] sm:px-8 sm:text-xs" style={{ color: "#a1a1aa" }}>
            <span>
              <span style={{ color: AMBER }}>■</span> {c.label} {"// "}{c.status}
            </span>
            {!closing && (
              <span style={{ color: "#f4f4f5" }}>
                {String(act + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </span>
            )}
          </div>

          {/* Capitulo */}
          {!closing && (
            <div key={act} className="cine-in absolute inset-x-0 bottom-[68px] px-4 sm:px-10">
              <p aria-hidden="true" className="font-mono text-xs uppercase tracking-[0.18em]" style={{ color: AMBER }}>
                {"// "}{String(act + 1).padStart(2, "0")}
              </p>
              <p className="mt-1 text-3xl font-extrabold uppercase leading-none tracking-tight sm:text-5xl">{ch.name}</p>
              <p className="mt-2 max-w-xl text-sm sm:text-base" style={{ color: "#d4d4d8" }}>{ch.line}</p>
            </div>
          )}

          {/* Cierre */}
          {closing && (
            <div className="cine-in absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
              <p className="font-mono text-xs uppercase tracking-[0.18em]" style={{ color: AMBER }}>{"// " + c.closing.kicker}</p>
              <h2 className="mt-3 text-5xl font-extrabold tracking-tight sm:text-7xl">{c.closing.title}</h2>
              <p className="mt-4 max-w-xl text-sm sm:text-base" style={{ color: "#d4d4d8" }}>{c.closing.text}</p>
              <a href="#contacto" className="mt-7 rounded-full px-6 py-3 text-sm font-semibold" style={{ backgroundColor: AMBER, color: "#0a0a0a" }}>
                {c.closing.cta} →
              </a>
            </div>
          )}

          {/* Linea de tiempo */}
          <div className="absolute inset-x-4 bottom-5 sm:inset-x-10" aria-hidden="true">
            <div className="relative h-px w-full" style={{ backgroundColor: "#3f3f46" }}>
              <div ref={playhead} className="absolute inset-0 origin-left" style={{ backgroundColor: AMBER, transform: "scaleX(0)" }} />
              {Array.from({ length: acts + 1 }).map((_, i) => (
                <span key={i} className="absolute top-0 h-2 w-px -translate-y-1/2" style={{ left: `${(i / acts) * 100}%`, backgroundColor: "#52525b" }} />
              ))}
            </div>
            {act === 0 && <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em]" style={{ color: "#71717a" }}>↓ {c.hint}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
