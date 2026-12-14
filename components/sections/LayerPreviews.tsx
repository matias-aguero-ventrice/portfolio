"use client";

import { m as motion, useReducedMotion } from "framer-motion";
import { BellRing, Check, ClipboardList, GitBranch, Lock, MousePointer2, ShieldCheck } from "lucide-react";

/* Mini maquetas animadas de cada capa: una idea visual de lo que se explica, para que el cliente se lo imagine.
   Son ilustraciones genericas (sin datos reales de ningun cliente). Con "reducir movimiento" quedan quietas. */

type Locale = "es" | "en";

const soft = "color-mix(in srgb, var(--text-secondary) 28%, transparent)";
const softer = "color-mix(in srgb, var(--text-secondary) 16%, transparent)";

/* Keyframes por tiempo (segundos) dentro de un ciclo de T segundos; repite el primer/ultimo valor en los bordes. */
function kf<V>(T: number, pts: [number, V][]) {
  const a = [...pts];
  if (a[0][0] > 0) a.unshift([0, a[0][1]]);
  if (a[a.length - 1][0] < T) a.push([T, a[a.length - 1][1]]);
  return { v: a.map((p) => p[1]), times: a.map((p) => p[0] / T) };
}
const loop = (T: number, times: number[]) => ({ duration: T, repeat: Infinity, ease: "linear" as const, times });

function useAppear() {
  const reduce = useReducedMotion();
  return (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 8 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.35, delay },
        };
}

/* 01 · Interfaz: una pantalla que se dibuja y un cursor que la usa */
function InterfacePreview({ locale }: { locale: Locale }) {
  const appear = useAppear();
  const reduce = useReducedMotion();
  const T = 5.5;
  const cx = kf(T, [[1.2, "80%"], [2.4, "21%"], [3.9, "21%"], [4.9, "80%"]]);
  const cy = kf(T, [[1.2, "34%"], [2.4, "85%"], [3.9, "85%"], [4.9, "34%"]]);
  const click = kf(T, [[2.7, 1], [2.85, 0.9], [3.05, 1]]);
  const toastO = kf(T, [[2.9, 0], [3.1, 1], [4.6, 1], [4.9, 0]]);
  const toastY = kf(T, [[2.9, -6], [3.1, 0], [4.6, 0], [4.9, -6]]);
  return (
    <div className="relative flex h-full flex-col">
      <div className="flex items-center gap-1.5 border-b px-3 py-2" style={{ borderColor: "var(--border)" }}>
        {[0, 1, 2].map((d) => (
          <span key={d} className="h-2 w-2 rounded-full" style={{ backgroundColor: soft }} />
        ))}
        <span className="ml-2 rounded-md px-2 py-0.5 font-mono text-[10px]" style={{ backgroundColor: softer, color: "var(--text-secondary)" }}>
          tuapp.com
        </span>
      </div>
      <div className="flex min-h-0 flex-1 gap-3 p-3">
        <motion.div className="hidden w-20 shrink-0 flex-col gap-2 sm:flex" {...appear(0.1)}>
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="h-2 rounded-full" style={{ backgroundColor: i === 0 ? "var(--accent)" : soft, width: i === 0 ? "80%" : `${70 - i * 8}%` }} />
          ))}
        </motion.div>
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <motion.div {...appear(0.2)}>
            <span className="block h-3 w-2/5 rounded-full" style={{ backgroundColor: "var(--text-primary)", opacity: 0.8 }} />
            <span className="mt-1.5 block h-2 w-3/5 rounded-full" style={{ backgroundColor: soft }} />
          </motion.div>
          <div className="grid grid-cols-3 gap-2">
            {[62, 84, 46].map((w, i) => (
              <motion.div key={i} className="rounded-lg border p-2" style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }} {...appear(0.4 + i * 0.15)}>
                <span className="block h-1.5 w-1/2 rounded-full" style={{ backgroundColor: soft }} />
                <motion.span
                  className="mt-2 block h-3 rounded-full"
                  style={{ width: `${w}%`, backgroundColor: i === 1 ? "var(--accent)" : "var(--text-primary)", opacity: i === 1 ? 1 : 0.7, originX: 0 }}
                  animate={reduce ? undefined : { scaleX: [1, 0.35, 1, 0.7, 1] }}
                  transition={{ duration: 4 + i * 0.6, repeat: Infinity, ease: "easeInOut", delay: 1 + i * 0.3 }}
                />
              </motion.div>
            ))}
          </div>
          <motion.div className="mt-auto flex items-center gap-2" {...appear(1)}>
            <motion.span
              className="rounded-md px-3 py-1 text-[10px] font-semibold"
              style={{ backgroundColor: "var(--accent)", color: "var(--background)" }}
              animate={reduce ? undefined : { scale: click.v }}
              transition={loop(T, click.times)}
            >
              {locale === "es" ? "Continuar" : "Continue"}
            </motion.span>
            <span className="rounded-md border px-3 py-1 text-[10px]" style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }}>
              {locale === "es" ? "Cancelar" : "Cancel"}
            </span>
            <span className="ml-auto hidden rounded-full border px-2 py-0.5 text-[10px] sm:block" style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }}>
              {locale === "es" ? "Móvil y escritorio" : "Mobile & desktop"}
            </span>
          </motion.div>
        </div>
      </div>

      {!reduce && (
        <>
          <motion.span
            className="absolute top-10 right-3 flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[10px]"
            style={{ borderColor: "var(--accent)", backgroundColor: "var(--surface)", color: "var(--text-primary)", opacity: 0 }}
            animate={{ opacity: toastO.v, y: toastY.v }}
            transition={loop(T, toastO.times)}
          >
            <Check className="h-3 w-3" style={{ color: "var(--accent)" }} />
            {locale === "es" ? "Guardado" : "Saved"}
          </motion.span>
          <motion.span
            className="absolute"
            style={{ left: cx.v[0], top: cy.v[0], color: "var(--text-primary)" }}
            animate={{ left: cx.v, top: cy.v }}
            transition={{ ...loop(T, cx.times), ease: "easeInOut" }}
          >
            <MousePointer2 className="h-4 w-4 fill-current" />
          </motion.span>
        </>
      )}
    </div>
  );
}

/* 02 · Logica: un pedido recorre las reglas, paso a paso, una y otra vez */
function LogicPreview({ locale }: { locale: Locale }) {
  const reduce = useReducedMotion();
  const steps = [
    { Icon: ClipboardList, label: locale === "es" ? "Entra el pedido" : "Order comes in" },
    { Icon: ShieldCheck, label: locale === "es" ? "Valida datos" : "Validate data" },
    { Icon: GitBranch, label: locale === "es" ? "Aplica reglas" : "Apply rules" },
    { Icon: BellRing, label: locale === "es" ? "Avisa al equipo" : "Notify the team" },
  ];
  const S = 0.9; // segundos por paso
  const T = steps.length * S + 1.2;
  return (
    <div className="flex h-full flex-col justify-center gap-5 px-4">
      <div className="flex items-start">
        {steps.map(({ Icon, label }, i) => {
          const pulse = kf(T, [[i * S, 1], [i * S + 0.15, 1.18], [i * S + 0.5, 1]]);
          const ring = kf(T, [[i * S, 0], [i * S + 0.15, 1], [i * S + 0.9, 0]]);
          const dot = kf(T, [[i * S + 0.25, 0], [i * S + S, 100]]);
          const dotO = kf(T, [[i * S + 0.24, 0], [i * S + 0.25, 1], [i * S + S - 0.02, 1], [i * S + S, 0]]);
          return (
            <div key={label} className="flex flex-1 items-start last:flex-none">
              <div className="flex w-16 shrink-0 flex-col items-center gap-2 sm:w-20">
                <motion.span
                  className="relative grid h-11 w-11 place-items-center rounded-full border"
                  style={{ borderColor: "var(--accent)", backgroundColor: "var(--surface)", color: "var(--accent)" }}
                  animate={reduce ? undefined : { scale: pulse.v }}
                  transition={loop(T, pulse.times)}
                >
                  {!reduce && (
                    <motion.span
                      className="absolute inset-0 rounded-full"
                      style={{ backgroundColor: "var(--accent)", opacity: 0 }}
                      animate={{ opacity: ring.v.map((x) => x * 0.22) }}
                      transition={loop(T, ring.times)}
                    />
                  )}
                  <Icon className="relative h-5 w-5" aria-hidden="true" />
                </motion.span>
                <span className="text-center text-[10px] leading-tight sm:text-xs" style={{ color: "var(--text-secondary)" }}>{label}</span>
              </div>
              {i < steps.length - 1 && (
                <span className="relative mt-[22px] h-px flex-1" style={{ backgroundColor: "var(--border)" }}>
                  <span className="absolute inset-0" style={{ backgroundColor: "var(--accent)", opacity: 0.35 }} />
                  {!reduce && (
                    <motion.span
                      className="absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full"
                      style={{ backgroundColor: "var(--accent)", boxShadow: "0 0 10px var(--accent)", left: "0%", opacity: 0 }}
                      animate={{ left: dot.v.map((x) => `${x}%`), opacity: dotO.v }}
                      transition={loop(T, dot.times)}
                    />
                  )}
                </span>
              )}
            </div>
          );
        })}
      </div>
      <p
        className="mx-auto rounded-full border px-3 py-1 text-center font-mono text-[10px]"
        style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }}
      >
        {locale === "es" ? "permisos · estados · validaciones" : "permissions · states · validations"}
      </p>
    </div>
  );
}

/* 03 · Datos: una consulta recorre las tablas relacionadas */
function DataPreview({ locale }: { locale: Locale }) {
  const reduce = useReducedMotion();
  const es = locale === "es";
  const tables = [
    { name: es ? "clientes" : "customers", fields: ["id", es ? "nombre" : "name", "plan"] },
    { name: es ? "pedidos" : "orders", fields: ["id", es ? "cliente_id" : "customer_id", "total"] },
    { name: es ? "pagos" : "payments", fields: ["id", es ? "pedido_id" : "order_id", es ? "estado" : "status"] },
  ];
  const T = 3.6;
  // Fila resaltada -> instante (s) en que se enciende
  const lit: Record<string, number> = { "0-0": 0.1, "1-1": 0.8, "1-0": 1.5, "2-1": 2.2 };
  // Punto que viaja por el conector i -> instante de salida
  const travel = [0.3, 1.7];
  return (
    <div className="flex h-full flex-col justify-center gap-4 px-4">
      <div className="flex items-center">
        {tables.map((tb, i) => (
          <div key={tb.name} className="flex min-w-0 flex-1 items-center">
            <motion.div
              className="w-full min-w-0 overflow-hidden rounded-lg border"
              style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: i * 0.2 }}
            >
              <div className="truncate px-1.5 py-1 font-mono text-[9px] font-semibold min-[400px]:px-2 min-[400px]:text-[10px] sm:text-xs" style={{ backgroundColor: "color-mix(in srgb, var(--accent) 14%, transparent)", color: "var(--accent)" }}>
                {tb.name}
              </div>
              {tb.fields.map((f, k) => {
                const t0 = lit[`${i}-${k}`];
                const o = t0 !== undefined ? kf(T, [[t0, 0], [t0 + 0.15, 0.28], [t0 + 0.9, 0.28], [t0 + 1.1, 0]]) : null;
                return (
                  <div key={f} className="relative flex min-w-0 items-center justify-between gap-1 border-t px-1.5 py-1 font-mono text-[9px] min-[400px]:px-2 min-[400px]:text-[10px] sm:text-xs" style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }}>
                    {o && !reduce && (
                      <motion.span
                        className="pointer-events-none absolute inset-0"
                        style={{ backgroundColor: "var(--accent)", opacity: 0 }}
                        animate={{ opacity: o.v }}
                        transition={loop(T, o.times)}
                      />
                    )}
                    <span className="relative min-w-0 truncate">{f}</span>
                    {k === 0 && <span className="relative" style={{ color: "var(--accent)" }}>PK</span>}
                    {k === 1 && i > 0 && <span className="relative" style={{ color: "var(--accent)" }}>FK</span>}
                  </div>
                );
              })}
            </motion.div>
            {i < tables.length - 1 && (
              <span className="relative mx-0.5 h-px w-2 shrink-0 min-[400px]:mx-1 min-[400px]:w-3 sm:w-6" style={{ backgroundColor: "var(--accent)" }}>
                {!reduce && (() => {
                  const d = kf(T, [[travel[i], 0], [travel[i] + 0.5, 100]]);
                  const dO = kf(T, [[travel[i] - 0.01, 0], [travel[i], 1], [travel[i] + 0.48, 1], [travel[i] + 0.5, 0]]);
                  return (
                    <motion.span
                      className="absolute top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
                      style={{ backgroundColor: "var(--accent)", boxShadow: "0 0 8px var(--accent)", left: "0%", opacity: 0 }}
                      animate={{ left: d.v.map((x) => `${x}%`), opacity: dO.v }}
                      transition={loop(T, d.times)}
                    />
                  );
                })()}
              </span>
            )}
          </div>
        ))}
      </div>
      <p
        className="mx-auto flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] sm:text-xs"
        style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }}
      >
        <Lock className="h-3 w-3" style={{ color: "var(--accent)" }} aria-hidden="true" />
        {es ? "Cada rol ve solo sus datos" : "Each role sees only its own data"}
      </p>
    </div>
  );
}

/* 04 · Integraciones: los mensajes van y vuelven entre tu app y otros servicios */
function IntegrationsPreview({ locale }: { locale: Locale }) {
  const reduce = useReducedMotion();
  const es = locale === "es";
  const nodes = [
    { label: es ? "Pagos" : "Payments", x: 14, y: 24 },
    { label: es ? "Mensajería" : "Messaging", x: 86, y: 24 },
    { label: es ? "Facturación" : "Invoicing", x: 14, y: 76 },
    { label: es ? "Mapas" : "Maps", x: 86, y: 76 },
  ];
  const T = 4.6;
  return (
    <div className="relative h-full">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {nodes.map((n) => (
          <line key={n.label} x1={50} y1={50} x2={n.x} y2={n.y} stroke="var(--accent)" strokeWidth={1.25} vectorEffect="non-scaling-stroke" opacity={0.45} />
        ))}
      </svg>

      {!reduce && (
        <motion.span
          className="absolute top-1/2 left-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-2xl border"
          style={{ borderColor: "var(--accent)" }}
          animate={{ scale: [1, 1.9], opacity: [0.5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
        />
      )}
      <div
        className="absolute top-1/2 left-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl border text-center text-[10px] leading-tight font-semibold"
        style={{ borderColor: "var(--accent)", backgroundColor: "var(--surface)", color: "var(--text-primary)", boxShadow: "0 0 24px var(--accent-glow)" }}
      >
        {es ? "Tu app" : "Your app"}
      </div>

      {nodes.map((n, i) => {
        const s = 0.3 + i * 0.85;
        const left = kf(T, [[s, 50], [s + 0.7, n.x], [s + 0.95, n.x], [s + 1.65, 50]]);
        const top = kf(T, [[s, 50], [s + 0.7, n.y], [s + 0.95, n.y], [s + 1.65, 50]]);
        const vis = kf(T, [[s - 0.01, 0], [s, 1], [s + 1.64, 1], [s + 1.65, 0]]);
        const pulse = kf(T, [[s + 0.65, 1], [s + 0.8, 1.14], [s + 1.2, 1]]);
        return (
          <span key={n.label}>
            <motion.span
              className="absolute -translate-x-1/2 -translate-y-1/2 rounded-lg border px-2.5 py-1 text-[10px] whitespace-nowrap sm:text-xs"
              style={{ left: `${n.x}%`, top: `${n.y}%`, borderColor: "var(--border)", backgroundColor: "var(--surface)", color: "var(--text-primary)" }}
              animate={reduce ? undefined : { scale: pulse.v }}
              transition={loop(T, pulse.times)}
            >
              {n.label}
            </motion.span>
            {!reduce && (
              <motion.span
                className="absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{ backgroundColor: "var(--accent)", boxShadow: "0 0 10px var(--accent)", left: `${left.v[0]}%`, top: `${top.v[0]}%`, opacity: 0 }}
                animate={{ left: left.v.map((x) => `${x}%`), top: top.v.map((x) => `${x}%`), opacity: vis.v }}
                transition={loop(T, left.times)}
              />
            )}
          </span>
        );
      })}
      <span className="absolute right-3 bottom-2 font-mono text-[10px]" style={{ color: "var(--text-secondary)" }}>API REST</span>
    </div>
  );
}

export function LayerPreview({ index, locale }: { index: number; locale: Locale }) {
  const views = [InterfacePreview, LogicPreview, DataPreview, IntegrationsPreview];
  const View = views[index] ?? InterfacePreview;
  return (
    <div
      className="relative mt-6 h-48 overflow-hidden rounded-xl border sm:h-52"
      style={{ borderColor: "var(--border)", backgroundColor: "var(--background)" }}
      aria-hidden="true"
    >
      <View locale={locale} />
    </div>
  );
}
