/* Textos del recorrido de software. Todo sale de lo ya publicado en Proyectos y Experiencia. */
import type { CinemaContent } from "@/lib/made3d-cinema";

export const softwareCinema: Record<"es" | "en", CinemaContent> = {
  es: {
    label: "Software",
    status: "En producción",
    hint: "Seguí bajando",
    skip: "Saltar video",
    present: "Ver presentación",
    alt: "Escritorio de desarrollo con código en pantalla y un tablero con gráficos naranjas",
    chapters: [
      { name: "Arquitectura", line: "Cada empresa ve solo sus datos y cada pago se verifica antes de darlo por bueno." },
      { name: "Integraciones", line: "Portales inmobiliarios, pagos y mensajes, conectados con los productos." },
      { name: "Producto", line: "Un sistema de ventas que hoy usa una red de corredores inmobiliarios." },
    ],
    closing: {
      kicker: "Producto y software",
      title: "Del código a la operación",
      text: "Diseño y desarrollo software de producto: CRM, integraciones y plataformas que hoy están en producción.",
      cta: "Ver proyectos",
      href: "#proyectos",
    },
  },
  en: {
    label: "Software",
    status: "In production",
    hint: "Keep scrolling",
    skip: "Skip video",
    present: "Watch the tour",
    alt: "A developer desk with code on screen and a dashboard with orange charts",
    chapters: [
      { name: "Architecture", line: "Each company sees only its own data, and every payment is verified before it counts." },
      { name: "Integrations", line: "Property portals, payments and messages, connected to the products." },
      { name: "Product", line: "A sales system that a network of real-estate brokers uses today." },
    ],
    closing: {
      kicker: "Product and software",
      title: "From code to operations",
      text: "I design and build product software: CRM, integrations and platforms that are live in production today.",
      cta: "See projects",
      href: "#proyectos",
    },
  },
};
