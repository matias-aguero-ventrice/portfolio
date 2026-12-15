/* Textos del recorrido de Made In 3D. Todo sale de lo ya publicado en Experiencia y Proyectos. */
export type CinemaContent = {
  label: string;
  status: string;
  hint: string;
  closing: { kicker: string; title: string; text: string; cta: string; href?: string };
  skip?: string;
  present?: string;
  chapters: { name: string; line: string }[];
  alt: string;
};

export const made3dCinema: Record<"es" | "en", CinemaContent> = {
  es: {
    label: "Made In 3D",
    status: "Desde mayo 2023",
    hint: "Seguí bajando",
    alt: "Impresora 3D construyendo una pieza naranja capa por capa",
    chapters: [
      { name: "Producción", line: "Manufactura aditiva: cada pieza se construye capa por capa." },
      { name: "Diseño y postventa", line: "Diseño, producción y atención directa al cliente." },
      { name: "Administración integral", line: "Marketing, comunicación y administración del negocio." },
    ],
    closing: {
      kicker: "Fundador y operador técnico",
      title: "Made In 3D",
      text: "Mi emprendimiento personal de manufactura aditiva en San Juan, Argentina. Trabajo con clientes finales y comercios.",
      cta: "Hablemos",
    },
  },
  en: {
    label: "Made In 3D",
    status: "Since May 2023",
    hint: "Keep scrolling",
    alt: "A 3D printer building an orange part layer by layer",
    chapters: [
      { name: "Production", line: "Additive manufacturing: every part is built layer by layer." },
      { name: "Design and after-sales", line: "Design, production and direct customer service." },
      { name: "End-to-end operations", line: "Marketing, communication and running the business." },
    ],
    closing: {
      kicker: "Founder and technical operator",
      title: "Made In 3D",
      text: "My personal additive manufacturing venture in San Juan, Argentina. I work with end customers and local shops.",
      cta: "Let's talk",
    },
  },
};
