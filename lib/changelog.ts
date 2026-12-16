export type ChangeEntry = { date: string; title: string; items: string[] };
export type Measurement = {
  title: string;
  measuredOn: string;
  method: string[];
  tableHead: string[];
  rows: string[][];
  caveat: string;
};
export type ChangelogContent = {
  back: string;
  eyebrow: string;
  title: string;
  intro: string;
  measureTitle: string;
  measurement: Measurement;
  logTitle: string;
  log: ChangeEntry[];
};

export const changelog: Record<"es" | "en", ChangelogContent> = {
  es: {
    back: "Volver al portfolio",
    eyebrow: "Novedades",
    title: "Qué cambió en este sitio",
    intro: "Este sitio es un producto más: tiene versiones, mediciones y un registro de cambios con fecha.",
    measureTitle: "Calidad medida",
    measurement: {
      title: "Lighthouse, producción",
      measuredOn: "Medido el 14 de diciembre de 2026",
      method: [
        "Herramienta: Lighthouse, perfil móvil con limitación de red y CPU simulada.",
        "Sobre el sitio publicado, con Chromium sin interfaz. Cinco corridas en la home y tres en cada caso.",
        "Se informa el rango y la media, no la mejor corrida.",
      ],
      tableHead: ["Página", "Rendimiento", "Accesibilidad", "Buenas prácticas", "SEO"],
      rows: [
        ["Inicio", "94–96 (media 95)", "100", "100", "100"],
        ["Casos de estudio", "93–97", "100", "100", "100"],
      ],
      caveat: "En la home: LCP 1,4 s, TBT medio 254 ms, CLS 0,001. Son resultados de laboratorio: no reemplazan datos de usuarios reales ni garantizan lo mismo en cualquier dispositivo.",
    },
    logTitle: "Registro de cambios",
    log: [
      {
        date: "16 de diciembre de 2026",
        title: "Recomendaciones y presentación guiada",
        items: [
          "Nueva página para dejar una recomendación (con enlace personalizable) y accesos desde el pie de página y la sección de testimonios.",
          "Las recomendaciones recibidas no se publican solas: quedan pendientes y las apruebo, edito o rechazo desde un panel privado antes de que aparezcan en el sitio.",
          "La intro de software ahora tiene un botón \"Ver presentación\" que inicia el recorrido guiado por todo el sitio.",
          "Capítulos de la intro ajustados al video final, y recorrido automático más pausado (12 segundos por video).",
        ],
      },
      {
        date: "15 de diciembre de 2026",
        title: "Software y Made In 3D en video, vista previa de enlaces y CV",
        items: [
          "Nueva primera pantalla de software: un video de 10 segundos que avanza con el scroll, con tres capítulos (arquitectura, integraciones, producto) y un cierre, antes del perfil.",
          "Nueva sección cinematográfica de Made In 3D: un video de 10 segundos que avanza con el scroll, con tres capítulos (producción, diseño y postventa, administración) y un cierre.",
          "La sección respeta \"reducir movimiento\" (muestra una imagen fija) y el video se descarga solo al acercarse.",
          "Vista previa de enlaces rediseñada: imagen legible en miniatura, título y descripción más cortos, y dirección canónica con www.",
          "Nueva sección \"Cómo trabajo\": cinco principios, cada uno con enlace al caso donde se ven.",
          "CV actualizado en español e inglés, alineado con el sitio, con resumen corto y viñetas con resultado; el enlace cambia según el idioma.",
          "Medición de calidad automática (Lighthouse) en cada cambio.",
        ],
      },
      {
        date: "14 de diciembre de 2026",
        title: "Casos de estudio, sala de decisiones y calidad",
        items: [
          "Casos de estudio de Numinap, Orvyt y Propital Codebase, con un diagrama ilustrativo cada uno.",
          "Cada caso indica autoría, evidencia y fecha de última revisión, y tiene botón para copiar el enlace e imagen propia al compartirlo.",
          "Nueva sala de decisiones: cuatro situaciones de producto para elegir y comparar.",
          "\"Cómo construyo\" ahora es interactivo, con vista previa animada de cada capa.",
          "Menos JavaScript inicial (LazyMotion y carga diferida de secciones pesadas) y un endpoint propio para los datos de GitHub, con caché de una hora.",
          "La intro de marca se muestra una sola vez por visita y el modo claro es el predeterminado.",
          "Secciones reorganizadas en bloques adaptables, y contraste de color corregido en las páginas de casos.",
          "Caso de estudio del CRM TuMatch/Orkezto.",
        ],
      },
      {
        date: "13 de diciembre de 2026",
        title: "Caso de MiSUPER y accesibilidad",
        items: [
          "Caso de estudio de MiSUPER, enlazado desde su tarjeta, con capturas del producto actual.",
          "Etiquetas de tecnología en cada experiencia.",
          "Correcciones de accesibilidad y carga más rápida de la imagen principal.",
        ],
      },
    ],
  },
  en: {
    back: "Back to portfolio",
    eyebrow: "Updates",
    title: "What changed on this site",
    intro: "This site is a product too: it has versions, measurements and a dated change log.",
    measureTitle: "Measured quality",
    measurement: {
      title: "Lighthouse, production",
      measuredOn: "Measured on 14 December 2026",
      method: [
        "Tool: Lighthouse, mobile profile with simulated network and CPU throttling.",
        "Run against the published site with headless Chromium. Five runs on the home page and three on each case.",
        "The range and the mean are reported, not the best run.",
      ],
      tableHead: ["Page", "Performance", "Accessibility", "Best practices", "SEO"],
      rows: [
        ["Home", "94–96 (mean 95)", "100", "100", "100"],
        ["Case studies", "93–97", "100", "100", "100"],
      ],
      caveat: "On the home page: LCP 1.4 s, mean TBT 254 ms, CLS 0.001. These are lab results: they do not replace real-user data nor guarantee the same on every device.",
    },
    logTitle: "Change log",
    log: [
      {
        date: "16 December 2026",
        title: "Recommendations and guided tour",
        items: [
          "New page to leave a recommendation (with a personalised link), reachable from the footer and the testimonials section.",
          "Received recommendations are never published automatically: they stay pending and I approve, edit or reject them from a private panel before they appear on the site.",
          "The software intro now has a \"Watch the tour\" button that starts the guided walkthrough of the whole site.",
          "Intro chapters adjusted to the final video, and a slower automatic tour (12 seconds per video).",
        ],
      },
      {
        date: "15 December 2026",
        title: "Software and Made In 3D on video, link preview and CV",
        items: [
          "New software opening screen: a 10-second video driven by scroll, with three chapters (architecture, integrations, product) and a closing scene, shown before the profile.",
          "New cinematic Made In 3D section: a 10-second video driven by scroll, with three chapters (production, design and after-sales, administration) and a closing scene.",
          "The section honours \"reduce motion\" (shows a still image) and the video only downloads when you get close.",
          "Redesigned link preview: image legible at thumbnail size, shorter title and description, and canonical address with www.",
          "New \"How I work\" section: five principles, each linking to the case where they show.",
          "CV updated in Spanish and English, aligned with the site, with a short summary and result-focused bullets; the link follows the language.",
          "Automated quality measurement (Lighthouse) on every change.",
        ],
      },
      {
        date: "14 December 2026",
        title: "Case studies, decision room and quality",
        items: [
          "Case studies for Numinap, Orvyt and Propital Codebase, each with an illustrative diagram.",
          "Each case states ownership, evidence and last review date, with a copy-link button and its own share image.",
          "New decision room: four product situations to choose from and compare.",
          "\"How I build\" is now interactive, with an animated preview of each layer.",
          "Less initial JavaScript (LazyMotion and deferred heavy sections) and an own endpoint for GitHub data, cached for one hour.",
          "The brand intro shows once per visit and light mode is the default.",
          "Sections rebuilt as responsive blocks, and colour contrast fixed on the case pages.",
          "CRM TuMatch/Orkezto case study.",
        ],
      },
      {
        date: "13 December 2026",
        title: "MiSUPER case and accessibility",
        items: [
          "MiSUPER case study, linked from its card, with screenshots of the current product.",
          "Technology tags on each experience entry.",
          "Accessibility fixes and faster loading of the main image.",
        ],
      },
    ],
  },
};
