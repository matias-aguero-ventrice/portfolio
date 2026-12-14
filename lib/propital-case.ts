/* Contenido del caso de estudio del repositorio principal de Grupo Propital (ES / EN).
   Describe conceptos de organización y proceso, revisados el 14/12/2026. Sin rutas internas, nombres de personas, identificadores
   de infraestructura ni cifras de negocio. */
import type { CaseStudyContent } from "@/lib/misuper-case";

export const propitalCase: Record<"es" | "en", CaseStudyContent> = {
  es: {
    back: "Volver al portfolio",
    eyebrow: "Caso de estudio",
    title: "Propital Codebase",
    tagline: "El monorepo de un grupo PropTech, donde personas y agentes de IA trabajan con las mismas reglas.",
    illustrates: "Poner reglas que valen igual para personas y agentes de IA, con fricción solo donde no hay vuelta atrás.",
    ownership: "Contribuyente al repositorio. Las decisiones son del equipo.",
    evidence: "Contrastado con el repositorio privado. Sin cifras, rutas internas ni nombres.",
    reviewed: "Diciembre de 2026",
    metaLabels: { role: "Rol", status: "Estado", stack: "Stack", site: "Sitio" },
    meta: {
      role: "Contribuyente al repositorio",
      status: "En uso activo",
      stack: "Python (FastAPI), TypeScript (Next.js, React Native), PostgreSQL / Supabase, AWS, GitHub Actions, Claude Code, MCP",
      site: "",
    },
    contextTitle: "El contexto",
    context: [
      "Grupo Propital desarrolla varios productos inmobiliarios y financieros (TuMatch / Orkezto, Numinap, Propirent, Orvyt). Gran parte de su código vive en un único repositorio: decenas de APIs en Python, varias aplicaciones web y una móvil, automatizaciones e integraciones, bases de datos versionadas y una base de conocimiento.",
      "Contribuyo a este repositorio. Lo que sigue describe cómo está organizado y qué decisiones lo sostienen; son decisiones del equipo, no todas mías. Lo interesante es que el repositorio está pensado para dos tipos de actores a la vez: desarrolladores y agentes de IA como Claude Code, que leen las mismas instrucciones, pasan por los mismos controles y dejan el mismo rastro.",
    ],
    decisionsTitle: "Seis decisiones que lo sostienen",
    problemLabel: "Problema",
    decisionLabel: "Decisión",
    resultLabel: "Resultado",
    decisions: [
      {
        title: "Todo cambio entra por un flujo con revisión independiente",
        problem:
          "Cuando una persona o una IA cambia código sin un criterio claro de qué significa terminado, no queda rastro de por qué se hizo ni quién lo revisó.",
        decision:
          "Toda tarea que toca código, infraestructura o configuración entra por un mismo flujo, y sin un issue no arranca. Una cadena de agentes especializados aclara los requisitos con criterios de aceptación numerados, diseña, implementa, genera las pruebas y revisa. La revisión de calidad nunca se omite y quien orquesta no se revisa a sí mismo. Se suman revisores de seguridad y de migraciones según lo que toque el cambio, y la profundidad es proporcional al riesgo.",
        result:
          "Cada cambio se puede rastrear hasta un criterio de aceptación. El único punto de control humano obligatorio es el paso a producción.",
      },
      {
        title: "Fricción solo donde el error no tiene vuelta atrás",
        problem:
          "Darles a los agentes de IA acceso a bases y a la nube sin frenarlos todo el tiempo, pero sin arriesgar una catástrofe.",
        decision:
          "Una filosofía explícita: lo reversible pasa sin fricción y la confirmación se reserva para las acciones sin vuelta atrás, como borrar tablas, borrar sin condición o desplegar a producción. La recuperabilidad y los permisos mínimos son el control principal. Los guardas son sensibles al contexto: preguntan en la sesión principal y deniegan en un subagente para no dejarlo colgado. Una prueba obliga a clasificar cada integración nueva como protegida o exenta.",
        result:
          "Los agentes trabajan rápido en lo reversible y se detienen ante lo irreversible, y nadie puede sumar una integración sin decidir qué control lleva.",
      },
      {
        title: "Una puerta HTTPS para llegar a bases dentro de una red privada",
        problem:
          "Los entornos de agentes en la nube solo salen a internet por HTTPS, así que no pueden conectarse directo a bases que viven en una red privada.",
        decision:
          "Un pequeño gateway HTTPS por entorno, con una función serverless dentro de la red privada, autenticación por token y migraciones idempotentes verificadas por checksum. La configuración de herramientas se versiona con variables y sin secretos literales.",
        result:
          "Los agentes acceden a los datos desde la nube y desde la máquina local por el mismo camino, sin abrir la red privada.",
      },
      {
        title: "Contratos de prueba compartidos en lugar de librerías compartidas",
        problem:
          "La misma regla de negocio, como validar un teléfono, está implementada por separado en Python y en JavaScript, y las implementaciones tienden a separarse.",
        decision:
          "En vez de acoplar los lenguajes con una librería común, un conjunto de vectores de prueba en JSON que cada suite de pruebas lee. Un control de CI exige que cada consumidor esté inscripto, y las excepciones conocidas tienen un tope.",
        result:
          "Si dos implementaciones divergen, una prueba falla, sin que Python y JavaScript dependan uno del otro.",
      },
      {
        title: "Quién cambia la base de datos, y cómo",
        problem:
          "El SQL puede convertirse en un canal para decisiones de negocio, como activar opciones, corregir datos o cambiar roles, sin ningún registro.",
        decision:
          "Las migraciones pertenecen al desarrollo y van atadas a un cambio de esquema o de código. Lo operativo se resuelve con una herramienta de backoffice, y si ese control no existe, construirlo es parte del trabajo. El código de las bases y las migraciones tiene dueños que deben aprobar y hay un revisor de seguridad de migraciones en el flujo.",
        result:
          "Las bases cambian por un camino con dueño y rastro, y lo operativo no depende de que alguien escriba SQL a mano.",
      },
      {
        title: "Que el repositorio sea cómodo para una IA, no solo para personas",
        problem:
          "Los agentes rinden menos con archivos enormes, reglas contradictorias y conocimiento disperso, y el equipo pierde lo que aprende en cada sesión.",
        decision:
          "Límites de tamaño por archivo nuevo, con aviso a las 350 líneas y bloqueo a las 500, un encabezado estándar que dice qué hace cada archivo y de qué depende, y un único conjunto de instrucciones donde los demás documentos apuntan a la fuente de verdad en lugar de duplicarla. La memoria compartida del equipo se versiona en el repositorio y la telemetría del propio flujo de trabajo se guarda en una base aparte, con un agente auditor de solo lectura.",
        result:
          "Lo que el equipo aprende queda en el repositorio y el proceso se puede medir, no solo discutir.",
      },
    ],
    numbersTitle: "",
    numbersNote: "",
    numbers: [],
    screensTitle: "",
    screens: [],
    diagram: {
      "title": "Cómo entra un cambio al repositorio",
      "caption": "Ilustrativo: esquema simplificado, sin datos reales.",
      "steps": [
            {
                  "tag": "Entrada",
                  "title": "Alguien propone un cambio",
                  "note": "Puede ser una persona o un agente de IA.",
                  "tone": "muted"
            },
            {
                  "tag": "Flujo",
                  "title": "Pasa por el flujo obligatorio",
                  "note": "Los mismos pasos para todos.",
                  "tone": "accent"
            },
            {
                  "tag": "Revisión",
                  "title": "Lo revisa alguien independiente",
                  "note": "Contra criterios de aceptación definidos antes.",
                  "tone": "warn"
            },
            {
                  "tag": "Guardas",
                  "title": "Lo reversible pasa; lo irreversible frena",
                  "note": "Solo las acciones que no se pueden deshacer piden confirmación.",
                  "tone": "warn"
            },
            {
                  "tag": "Resultado",
                  "title": "El cambio se integra",
                  "note": "Con la revisión y las guardas registradas.",
                  "tone": "ok"
            }
      ]
},
    confidentialNote:
      "Es el repositorio privado de una empresa, por eso no incluyo capturas, rutas internas, nombres de personas ni datos de infraestructura o de negocio. Puedo explicar cualquiera de estos puntos en una conversación.",
    pendingTitle: "",
    pending: [],
    ctaSite: "",
    ctaContact: "Hablemos",
  },
  en: {
    back: "Back to portfolio",
    eyebrow: "Case study",
    title: "Propital Codebase",
    tagline: "The monorepo of a PropTech group, where people and AI agents work under the same rules.",
    illustrates: "Setting rules that apply equally to people and AI agents, with friction only where there is no way back.",
    ownership: "Repository contributor. The decisions are the team's.",
    evidence: "Checked against the private repository. No figures, internal paths or names.",
    reviewed: "December 2026",
    metaLabels: { role: "Role", status: "Status", stack: "Stack", site: "Site" },
    meta: {
      role: "Repository contributor",
      status: "Actively used",
      stack: "Python (FastAPI), TypeScript (Next.js, React Native), PostgreSQL / Supabase, AWS, GitHub Actions, Claude Code, MCP",
      site: "",
    },
    contextTitle: "The context",
    context: [
      "Grupo Propital builds several real-estate and financial products (TuMatch / Orkezto, Numinap, Propirent, Orvyt). Much of its code lives in a single repository: dozens of Python APIs, several web applications and a mobile one, automations and integrations, versioned databases and a knowledge base.",
      "I contribute to this repository. What follows describes how it is organized and which decisions hold it together; they are the team's decisions, not all mine. What is interesting is that the repository is designed for two kinds of actors at once: developers and AI agents such as Claude Code, who read the same instructions, go through the same controls and leave the same trail.",
    ],
    decisionsTitle: "Six decisions that hold it together",
    problemLabel: "Problem",
    decisionLabel: "Decision",
    resultLabel: "Result",
    decisions: [
      {
        title: "Every change enters through a flow with independent review",
        problem:
          "When a person or an AI changes code without a clear definition of done, there is no trace of why it was done or who reviewed it.",
        decision:
          "Any task that touches code, infrastructure or configuration enters through the same flow, and without an issue it does not start. A chain of specialized agents clarifies requirements with numbered acceptance criteria, designs, implements, generates tests and reviews. The quality review is never skipped and whoever orchestrates does not review their own work. Security and migration reviewers are added depending on what the change touches, and depth is proportional to risk.",
        result:
          "Every change can be traced back to an acceptance criterion. The only mandatory human checkpoint is the step to production.",
      },
      {
        title: "Friction only where a mistake cannot be undone",
        problem:
          "Giving AI agents access to databases and the cloud without slowing them down all the time, but without risking a catastrophe.",
        decision:
          "An explicit philosophy: what is reversible goes through without friction, and confirmation is reserved for actions with no way back, such as dropping tables, deleting without a condition or deploying to production. Recoverability and least privilege are the main control. The guards are context-aware: they ask in the main session and deny in a subagent so it does not hang. A test forces every new integration to be classified as guarded or exempt.",
        result:
          "Agents move fast on what is reversible and stop at what is not, and nobody can add an integration without deciding which control it carries.",
      },
      {
        title: "An HTTPS door to reach databases inside a private network",
        problem:
          "Cloud agent environments only reach the internet over HTTPS, so they cannot connect directly to databases that live in a private network.",
        decision:
          "A small HTTPS gateway per environment, with a serverless function inside the private network, token authentication and idempotent migrations verified by checksum. Tool configuration is versioned with variables and no literal secrets.",
        result:
          "Agents reach the data from the cloud and from a local machine the same way, without opening the private network.",
      },
      {
        title: "Shared test contracts instead of shared libraries",
        problem:
          "The same business rule, such as validating a phone number, is implemented separately in Python and JavaScript, and the implementations tend to drift apart.",
        decision:
          "Instead of coupling the languages with a common library, a set of JSON test vectors that every test suite reads. A CI check requires every consumer to be enrolled, and known exceptions have a cap.",
        result:
          "If two implementations diverge, a test fails, without Python and JavaScript depending on each other.",
      },
      {
        title: "Who changes the database, and how",
        problem:
          "SQL can become a channel for business decisions, such as toggling options, fixing data or changing roles, with no record at all.",
        decision:
          "Migrations belong to development and are tied to a schema or code change. Operational work is done through a backoffice tool, and if that control does not exist, building it is part of the job. Database and migration code has owners who must approve, and a migration-safety reviewer is part of the flow.",
        result:
          "Databases change through a path with an owner and a trail, and operational work does not depend on someone writing SQL by hand.",
      },
      {
        title: "Making the repository comfortable for an AI, not only for people",
        problem:
          "Agents perform worse with huge files, contradictory rules and scattered knowledge, and the team loses what it learns in every session.",
        decision:
          "Size limits for new files, with a warning at 350 lines and a block at 500, a standard header saying what each file does and what it depends on, and a single set of instructions where other documents point to the source of truth instead of duplicating it. The team's shared memory is versioned in the repository and the workflow's own telemetry is stored in a separate database, with a read-only auditor agent.",
        result:
          "What the team learns stays in the repository and the process can be measured, not just discussed.",
      },
    ],
    numbersTitle: "",
    numbersNote: "",
    numbers: [],
    screensTitle: "",
    screens: [],
    diagram: {
      "title": "How a change enters the repository",
      "caption": "Illustrative: simplified diagram, no real data.",
      "steps": [
            {
                  "tag": "Input",
                  "title": "Someone proposes a change",
                  "note": "A person or an AI agent.",
                  "tone": "muted"
            },
            {
                  "tag": "Flow",
                  "title": "It goes through the mandatory flow",
                  "note": "The same steps for everyone.",
                  "tone": "accent"
            },
            {
                  "tag": "Review",
                  "title": "Someone independent reviews it",
                  "note": "Against acceptance criteria defined beforehand.",
                  "tone": "warn"
            },
            {
                  "tag": "Guards",
                  "title": "Reversible passes; irreversible stops",
                  "note": "Only actions that cannot be undone ask for confirmation.",
                  "tone": "warn"
            },
            {
                  "tag": "Result",
                  "title": "The change is merged",
                  "note": "With the review and guards on record.",
                  "tone": "ok"
            }
      ]
},
    confidentialNote:
      "This is a company's private repository, so I do not include screenshots, internal paths, names of people, or infrastructure or business data. I am happy to explain any of these points in a conversation.",
    pendingTitle: "",
    pending: [],
    ctaSite: "",
    ctaContact: "Let's talk",
  },
};
