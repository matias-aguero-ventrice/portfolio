/* Textos del recorrido de software. Todo sale de lo ya publicado en Proyectos y Experiencia. */
import type { CinemaContent } from "@/lib/made3d-cinema";

export const softwareCinema: Record<"es" | "en", CinemaContent> = {
  es: {
    label: "Software",
    status: "En producción",
    hint: "Seguí bajando",
    skip: "Saltar intro",
    present: "Ver presentación",
    alt: "Escritorio de desarrollo con código en pantalla y un tablero con gráficos naranjas",
    chapters: [
      { name: "Arquitectura", line: "Multi-tenant, aislamiento por fila y pagos verificados, desde la primera línea de código." },
      { name: "Integraciones", line: "La cámara se aleja y aparece el sistema: plataformas conectadas por API REST entre productos." },
      { name: "Producto", line: "El panorama completo: un CRM corporativo para una red de corredores, operando en producción." },
    ],
    closing: {
      kicker: "Producto y software",
      title: "Del código a la operación",
      text: "Diseño y desarrollo software de producto: CRM, integraciones y plataformas que hoy están en producción.",
      cta: "Conocé mi perfil",
      href: "#inicio",
    },
  },
  en: {
    label: "Software",
    status: "In production",
    hint: "Keep scrolling",
    skip: "Skip intro",
    present: "Watch the tour",
    alt: "A developer desk with code on screen and a dashboard with orange charts",
    chapters: [
      { name: "Architecture", line: "Multi-tenant, row-level isolation and verified payments, from the first line of code." },
      { name: "Integrations", line: "The camera pulls back and the system appears: platforms connected through REST APIs across products." },
      { name: "Product", line: "The full picture: a corporate CRM for a network of brokers, running in production." },
    ],
    closing: {
      kicker: "Product and software",
      title: "From code to operations",
      text: "I design and build product software: CRM, integrations and platforms that are live in production today.",
      cta: "Meet me",
      href: "#inicio",
    },
  },
};
