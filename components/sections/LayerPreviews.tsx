"use client";

import { motion, useReducedMotion } from "framer-motion";
import { BellRing, ClipboardList, GitBranch, ShieldCheck, Lock } from "lucide-react";

/* Mini maquetas de cada capa: una idea visual de lo que se explica, para que el cliente se lo imagine.
   Son ilustraciones genericas (sin datos reales de ningun cliente). */

type Locale = "es" | "en";

const soft = "color-mix(in srgb, var(--text-secondary) 28%, transparent)";
const softer = "color-mix(in srgb, var(--text-secondary) 16%, transparent)";

function useAppear() {
  const reduce = useReducedMotion();
  return (delay: number, extra: object = {}) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 8, ...extra },
          animate: { opacity: 1, y: 0, scaleX: 1, scaleY: 1 },
          transition: { duration: 0.35, delay },
        };
}

/* 01 · Interfaz: una pantalla que se va dibujando */
function InterfacePreview({ locale }: { locale: Locale }) {
  const appear = useAppear();
  return (
    <div className="flex h-full flex-col">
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
                <span className="mt-2 block h-3 rounded-full" style={{ width: `${w}%`, backgroundColor: i === 1 ? "var(--accent)" : "var(--text-primary)", opacity: i === 1 ? 1 : 0.7 }} />
              </motion.div>
            ))}
          </div>
          <motion.div className="mt-auto flex items-center gap-2" {...appear(1)}>
            <span className="rounded-md px-3 py-1 text-[10px] font-semibold" style={{ backgroundColor: "var(--accent)", color: "var(--background)" }}>
              {locale === "es" ? "Continuar" : "Continue"}
            </span>
            <span className="rounded-md border px-3 py-1 text-[10px]" style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }}>
              {locale === "es" ? "Cancelar" : "Cancel"}
            </span>
            <span className="ml-auto hidden rounded-full border px-2 py-0.5 text-[10px] sm:block" style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }}>
              {locale === "es" ? "Móvil y escritorio" : "Mobile & desktop"}
            </span>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/* 02 · Logica: el recorrido de un pedido, paso a paso */
function LogicPreview({ locale }: { locale: Locale }) {
  const reduce = useReducedMotion();
  const steps = [
    { Icon: ClipboardList, label: locale === "es" ? "Entra el pedido" : "Order comes in" },
    { Icon: ShieldCheck, label: locale === "es" ? "Valida datos" : "Validate data" },
    { Icon: GitBranch, label: locale === "es" ? "Aplica reglas" : "Apply rules" },
    { Icon: BellRing, label: locale === "es" ? "Avisa al equipo" : "Notify the team" },
  ];
  const step = 0.45;
  return (
    <div className="flex h-full flex-col justify-center gap-5 px-4">
      <div className="flex items-start">
        {steps.map(({ Icon, label }, i) => (
          <div key={label} className="flex flex-1 items-start last:flex-none">
            <div className="flex w-16 shrink-0 flex-col items-center gap-2 sm:w-20">
              <motion.span
                className="grid h-11 w-11 place-items-center rounded-full border"
                style={{ borderColor: "var(--accent)", backgroundColor: "var(--surface)", color: "var(--accent)" }}
                initial={reduce ? false : { scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3, delay: i * step }}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </motion.span>
              <span className="text-center text-[10px] leading-tight sm:text-xs" style={{ color: "var(--text-secondary)" }}>{label}</span>
            </div>
            {i < steps.length - 1 && (
              <span className="relative mt-[22px] h-px flex-1" style={{ backgroundColor: "var(--border)" }}>
                <motion.span
                  className="absolute inset-0 origin-left"
                  style={{ backgroundColor: "var(--accent)" }}
                  initial={reduce ? false : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: step * 0.9, delay: i * step + 0.25 }}
                />
              </span>
            )}
          </div>
        ))}
      </div>
      <motion.p
        className="mx-auto rounded-full border px-3 py-1 text-center font-mono text-[10px]"
        style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }}
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4 * step }}
      >
        {locale === "es" ? "permisos · estados · validaciones" : "permissions · states · validations"}
      </motion.p>
    </div>
  );
}

/* 03 · Datos: tablas relacionadas */
function DataPreview({ locale }: { locale: Locale }) {
  const reduce = useReducedMotion();
  const es = locale === "es";
  const tables = [
    { name: es ? "clientes" : "customers", fields: ["id", es ? "nombre" : "name", "plan"] },
    { name: es ? "pedidos" : "orders", fields: ["id", es ? "cliente_id" : "customer_id", "total"] },
    { name: es ? "pagos" : "payments", fields: ["id", es ? "pedido_id" : "order_id", es ? "estado" : "status"] },
  ];
  return (
    <div className="flex h-full flex-col justify-center gap-4 px-4">
      <div className="flex items-center">
        {tables.map((tb, i) => (
          <div key={tb.name} className="flex flex-1 items-center">
            <motion.div
              className="w-full overflow-hidden rounded-lg border"
              style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: i * 0.3 }}
            >
              <div className="px-2 py-1 font-mono text-[10px] font-semibold sm:text-xs" style={{ backgroundColor: "color-mix(in srgb, var(--accent) 14%, transparent)", color: "var(--accent)" }}>
                {tb.name}
              </div>
              {tb.fields.map((f, k) => (
                <div key={f} className="flex items-center justify-between border-t px-2 py-1 font-mono text-[10px] sm:text-xs" style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }}>
                  <span className="truncate">{f}</span>
                  {k === 0 && <span style={{ color: "var(--accent)" }}>PK</span>}
                  {k === 1 && i > 0 && <span style={{ color: "var(--accent)" }}>FK</span>}
                </div>
              ))}
            </motion.div>
            {i < tables.length - 1 && (
              <motion.span
                className="mx-1 h-px w-3 shrink-0 sm:w-6"
                style={{ backgroundColor: "var(--accent)" }}
                initial={reduce ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: i * 0.3 + 0.35, duration: 0.25 }}
              />
            )}
          </div>
        ))}
      </div>
      <motion.p
        className="mx-auto flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] sm:text-xs"
        style={{ borderColor: "var(--border)", color: "var(--text-secondary)" }}
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
      >
        <Lock className="h-3 w-3" style={{ color: "var(--accent)" }} aria-hidden="true" />
        {es ? "Cada rol ve solo sus datos" : "Each role sees only its own data"}
      </motion.p>
    </div>
  );
}

/* 04 · Integraciones: tu app conectada con otros servicios */
function IntegrationsPreview({ locale }: { locale: Locale }) {
  const reduce = useReducedMotion();
  const es = locale === "es";
  const nodes = [
    { label: es ? "Pagos" : "Payments", x: 14, y: 24 },
    { label: es ? "Mensajería" : "Messaging", x: 86, y: 24 },
    { label: es ? "Facturación" : "Invoicing", x: 14, y: 76 },
    { label: es ? "Mapas" : "Maps", x: 86, y: 76 },
  ];
  return (
    <div className="relative h-full">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {nodes.map((n, i) => (
          <motion.line
            key={n.label}
            x1={50}
            y1={50}
            x2={n.x}
            y2={n.y}
            stroke="var(--accent)"
            strokeWidth={1.25}
            vectorEffect="non-scaling-stroke"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ duration: 0.5, delay: 0.3 + i * 0.2 }}
          />
        ))}
      </svg>
      <motion.div
        className="absolute top-1/2 left-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl border text-center text-[10px] leading-tight font-semibold"
        style={{ borderColor: "var(--accent)", backgroundColor: "var(--surface)", color: "var(--text-primary)", boxShadow: "0 0 24px var(--accent-glow)" }}
        initial={reduce ? false : { scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.35 }}
      >
        {es ? "Tu app" : "Your app"}
      </motion.div>
      {nodes.map((n, i) => (
        <motion.span
          key={n.label}
          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-lg border px-2.5 py-1 text-[10px] whitespace-nowrap sm:text-xs"
          style={{ left: `${n.x}%`, top: `${n.y}%`, borderColor: "var(--border)", backgroundColor: "var(--surface)", color: "var(--text-primary)" }}
          initial={reduce ? false : { opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: 0.5 + i * 0.2 }}
        >
          {n.label}
        </motion.span>
      ))}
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
