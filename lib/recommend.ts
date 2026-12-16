export type RecommendContent = {
  back: string;
  title: string;
  intro: string;
  notes: string[];
  labels: {
    name: string; namePh: string;
    role: string; rolePh: string;
    relation: string; relations: string[];
    text: string; textPh: string; textHint: string;
    email: string; emailHint: string;
    linkedin: string; linkedinPh: string;
    consent: string;
    send: string; sending: string; sent: string; error: string;
    thanks: string; thanksText: string;
  };
};

export const recommend: Record<"es" | "en", RecommendContent> = {
  es: {
    back: "Volver al portfolio",
    title: "Dejame una recomendación",
    intro: "Si trabajamos juntos, me ayudás mucho con unas líneas sobre cómo fue la experiencia. Lleva un par de minutos.",
    notes: [
      "Escribilo con tus palabras: qué necesitabas, qué hice y cómo resultó.",
      "Voy a revisar cada mensaje antes de publicarlo. Nada aparece en el sitio sin mi revisión y tu permiso.",
    ],
    labels: {
      name: "Tu nombre", namePh: "Nombre y apellido",
      role: "Tu cargo y empresa", rolePh: "Ej.: Gerente de operaciones, Mi Empresa",
      relation: "Cómo trabajamos juntos", relations: ["Fui tu cliente", "Fuimos del mismo equipo", "Fui tu jefe o gestioné tu trabajo", "Otro"],
      text: "Tu recomendación", textPh: "Contá cómo fue trabajar conmigo…", textHint: "Entre 40 y 1500 caracteres.",
      email: "Tu email (opcional)", emailHint: "Solo para confirmar tu autoría. No se publica.",
      linkedin: "Tu perfil de LinkedIn (opcional)", linkedinPh: "https://www.linkedin.com/in/…",
      consent: "Autorizo a publicar esta recomendación con mi nombre y cargo en matiasaguero.dev.",
      send: "Enviar recomendación", sending: "Enviando…", sent: "Enviado", error: "No se pudo enviar. Probá de nuevo.",
      thanks: "¡Gracias!", thanksText: "Recibí tu recomendación. La reviso y, si todo está bien, la publico en el sitio.",
    },
  },
  en: {
    back: "Back to portfolio",
    title: "Leave me a recommendation",
    intro: "If we worked together, a few lines about the experience help me a lot. It takes a couple of minutes.",
    notes: [
      "Write it in your own words: what you needed, what I did and how it turned out.",
      "I review every message before publishing. Nothing appears on the site without my review and your permission.",
    ],
    labels: {
      name: "Your name", namePh: "First and last name",
      role: "Your role and company", rolePh: "E.g. Operations manager, My Company",
      relation: "How we worked together", relations: ["I was your client", "We were on the same team", "I managed your work", "Other"],
      text: "Your recommendation", textPh: "Tell me what it was like to work with me…", textHint: "Between 40 and 1500 characters.",
      email: "Your email (optional)", emailHint: "Only to confirm authorship. It is not published.",
      linkedin: "Your LinkedIn profile (optional)", linkedinPh: "https://www.linkedin.com/in/…",
      consent: "I allow this recommendation to be published with my name and role on matiasaguero.dev.",
      send: "Send recommendation", sending: "Sending…", sent: "Sent", error: "Could not send. Please try again.",
      thanks: "Thank you!", thanksText: "I received your recommendation. I will review it and, if everything is fine, publish it on the site.",
    },
  },
};
