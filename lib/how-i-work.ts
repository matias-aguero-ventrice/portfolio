export type Principle = { title: string; text: string; href: string; caseName: string };
export type HowIWorkContent = { title: string; intro: string; seeIn: string; items: Principle[] };

export const howIWork: Record<"es" | "en", HowIWorkContent> = {
  es: {
    title: "Cómo trabajo",
    intro: "Cinco principios que se repiten en mis proyectos. Cada uno sale de una decisión real, no de un eslogan.",
    seeIn: "Se ve en",
    items: [
      {
        title: "No invento datos",
        text: "Si falta un dato, lo digo. Un número ausente cuesta menos confianza que uno inventado, sobre todo cuando hay plata de por medio.",
        href: "/proyectos/numinap",
        caseName: "Numinap",
      },
      {
        title: "Verifico antes de confiar",
        text: "Un aviso de pago solo dice que hay algo que revisar. El dato se vuelve a pedir directamente a la fuente antes de actuar.",
        href: "/proyectos/orvyt",
        caseName: "Orvyt",
      },
      {
        title: "Diseño para que repetir no duela",
        text: "Si repetir una operación no cambia el resultado, no hace falta evitar que se repita. Reintentar deja de ser un riesgo.",
        href: "/proyectos/misuper",
        caseName: "MiSUPER",
      },
      {
        title: "Fricción solo donde no hay vuelta atrás",
        text: "Pedir confirmación en todo enseña a aprobar sin leer. La pongo en lo irreversible y dejo que el resto fluya, para personas y para agentes de IA.",
        href: "/proyectos/propital",
        caseName: "Propital Codebase",
      },
      {
        title: "Digo qué es mío y qué evidencia hay",
        text: "Cada caso indica mi parte, cómo lo comprobé y cuándo lo revisé. Lo que no puedo respaldar no lo publico.",
        href: "/novedades",
        caseName: "Novedades",
      },
    ],
  },
  en: {
    title: "How I work",
    intro: "Five principles that repeat across my projects. Each comes from a real decision, not a slogan.",
    seeIn: "Seen in",
    items: [
      {
        title: "I don't make up data",
        text: "If a piece of data is missing, I say so. A missing number costs less trust than an invented one, especially when money is involved.",
        href: "/proyectos/numinap",
        caseName: "Numinap",
      },
      {
        title: "I verify before I trust",
        text: "A payment notice only says there is something to check. The data is requested again directly from the source before acting.",
        href: "/proyectos/orvyt",
        caseName: "Orvyt",
      },
      {
        title: "I design so that repeating doesn't hurt",
        text: "If repeating an operation does not change the result, you do not need to prevent the repeat. Retrying stops being a risk.",
        href: "/proyectos/misuper",
        caseName: "MiSUPER",
      },
      {
        title: "Friction only where there's no way back",
        text: "Asking for confirmation on everything teaches people to approve without reading. I put it on what is irreversible and let the rest flow, for people and AI agents alike.",
        href: "/proyectos/propital",
        caseName: "Propital Codebase",
      },
      {
        title: "I say what is mine and what the evidence is",
        text: "Each case states my part, how I checked it and when I reviewed it. What I cannot back up, I do not publish.",
        href: "/novedades",
        caseName: "Updates",
      },
    ],
  },
};
