/* Contenido del caso de estudio del CRM TuMatch / Orkezto (ES / EN).
   Las cifras salen del repositorio privado, medidas el 14/12/2026 sobre el ultimo commit disponible (25/11/2026).
   Sin capturas ni datos de clientes por confidencialidad. */
import type { CaseStudyContent } from "@/lib/misuper-case";

export const crmCase: Record<"es" | "en", CaseStudyContent> = {
  es: {
    back: "Volver al portfolio",
    eyebrow: "Caso de estudio",
    title: "CRM TuMatch / Orkezto",
    tagline: "Un CRM inmobiliario de marca blanca que opera dos marcas y muchas oficinas desde una sola base de código.",
    metaLabels: { role: "Rol", status: "Estado", stack: "Stack", site: "Sitio" },
    meta: {
      role: "Responsable del repositorio · más de 400 pull requests integrados",
      status: "En producción",
      stack: "Next.js 16, React, TypeScript, Supabase / PostgreSQL (RLS), Mercado Pago, Upstash, Sentry, Jest, Playwright",
      site: "",
    },
    contextTitle: "El problema",
    context: [
      "Una red de corredores de propiedades en Chile necesita un solo lugar para captar propiedades, atender compradores y arrendatarios, publicar en portales, cerrar negocios y calcular comisiones. Además, el mismo producto se vende bajo dos marcas (TuMatch y Orkezto) y a oficinas que quieren su propia marca y su propio portal.",
      "Soy responsable del repositorio: reviso y apruebo los cambios, publico versiones y resuelvo las urgencias. El sistema fue creciendo con la operación, así que las decisiones de abajo son las que sostienen que siga creciendo sin romperse.",
    ],
    decisionsTitle: "Seis decisiones que definen el sistema",
    problemLabel: "Problema",
    decisionLabel: "Decisión",
    resultLabel: "Resultado",
    decisions: [
      {
        title: "Una base de código, dos marcas y muchas oficinas",
        problem:
          "Mantener un CRM por marca y otro por cada oficina con marca propia multiplica el trabajo y hace que las versiones se separen.",
        decision:
          "Una sola aplicación donde la marca se resuelve por dominio y cada oficina es una organización (tenant) con su propia marca y su portal. Los permisos combinan el rol del usuario con su rol dentro de la organización.",
        result:
          "Dos productos y el modelo de marca blanca salen del mismo repositorio. La regla del equipo es verificar cada cambio en ambas marcas antes de darlo por terminado.",
      },
      {
        title: "El aislamiento de datos vive en la base, no solo en la aplicación",
        problem:
          "Con varias oficinas en la misma base, un filtro olvidado en una pantalla alcanza para mostrar datos ajenos.",
        decision:
          "Seguridad por fila en PostgreSQL: más de 130 políticas repartidas en las migraciones, con migraciones dedicadas a aislar los datos por organización y a restringir el acceso anónimo. Encima, un middleware valida la sesión, bloquea escrituras a los roles de solo lectura y hay límites de uso por Redis.",
        result:
          "Si una pantalla o un endpoint falla en filtrar, la base igual no entrega datos de otra organización. Las políticas se prueban junto con el resto del código.",
      },
      {
        title: "Migrar de Google Sheets a PostgreSQL sin detener la operación",
        problem:
          "El equipo comercial trabajaba sobre planillas de Google. Cambiar de fuente de datos de golpe habría frenado la operación.",
        decision:
          "Una capa de repositorios que esconde de dónde vienen los datos: las lecturas salen de Supabase con caché y las escrituras van a Supabase y se proyectan a la planilla con reintentos y una cola persistente. La planilla pasó a ser una proyección con consistencia eventual, no la fuente de verdad.",
        result:
          "La fuente de datos cambió por debajo de las pantallas, sin una fecha de corte. Las proyecciones fallidas se registran y se reintentan, y nunca bloquean la respuesta al usuario.",
      },
      {
        title: "Del embudo por persona al embudo por propiedad",
        problem:
          "Un comprador puede estar negociando dos propiedades en estados distintos y un vendedor puede tener tres publicadas. Con un solo estado por persona, cada tarjeta tenía que caer en una única columna.",
        decision:
          "Una entidad propia, el deal: una operación sobre una propiedad entre dos partes, con su propio estado. Una persona aparece en tantas columnas como etapas distintas tengan sus operaciones. Cuando hay ofertas competidoras, una reserva pone las demás en espera, la firma las cierra y, si la reserva se cae, vuelven a activarse.",
        result:
          "El mismo deal se ve desde los dos embudos, así que ya no hay que mantener un espejo entre comprador y vendedor. Primero escribí el diseño con criterios de aceptación y recién después lo implementé.",
      },
      {
        title: "Publicar en portales desde un solo registro de propiedad",
        problem:
          "Cada portal pide su formato y cada oficina publica en los suyos. Cargar la misma propiedad varias veces es lento y genera datos que no coinciden.",
        decision:
          "La propiedad se carga una vez y cada organización tiene su propio feed público en XML para los portales que lo aceptan, con integraciones directas para los que no. Las descripciones por portal se generan con IA a partir de los mismos datos.",
        result:
          "Un cambio en la ficha de la propiedad llega a todos los portales conectados. Sumar un portal es agregar un adaptador, no tocar el modelo de datos.",
      },
      {
        title: "Un flujo de trabajo que protege producción",
        problem:
          "Con un equipo chico y un sistema en producción, cualquier cambio sin criterio claro termina en una urgencia.",
        decision:
          "Cada tarea parte de un issue, con requisitos y criterios de aceptación numerados. Esos criterios guían el diseño, las pruebas y la revisión; las pruebas se verifican alterándolas a propósito para confirmar que fallan; y hay una revisión de seguridad cuando el cambio toca datos, permisos o pagos. Las acciones irreversibles sobre producción, como desactivar planes de Mercado Pago, se escriben como scripts que por defecto solo simulan y necesitan una bandera explícita para aplicarse.",
        result:
          "El único punto de control humano es el paso de desarrollo a producción. Los cambios riesgosos llegan con su simulación revisada de antemano.",
      },
    ],
    numbersTitle: "Cifras del repositorio",
    numbers: [
      { value: "199", label: "migraciones de base de datos" },
      { value: "479", label: "endpoints de API" },
      { value: "+10.000", label: "pruebas automáticas en más de 800 archivos" },
    ],
    numbersNote: "Medido en el repositorio el 14/12/2026, sobre el último commit disponible (25/11/2026). Las pruebas son un conteo aproximado de bloques it/test.",
    screensTitle: "",
    screens: [],
    confidentialNote:
      "Este es un producto en operación con datos de clientes reales, por eso no muestro capturas ni nombres de clientes. Puedo hacer una demo en vivo con datos de prueba si lo necesitás.",
    pendingTitle: "Lo que sigue pendiente",
    pending: [
      "Varias aplicaciones del monorepo (portal público, sitio corporativo, academia) y los paquetes compartidos son por ahora estructura vacía: el código vive dentro del CRM y se separará cuando escale por su cuenta.",
      "La planilla de Google sigue existiendo como proyección para el equipo que todavía trabaja con ella; el objetivo es poder apagarla.",
      "Parte del código más antiguo conserva el estilo anterior a la capa de repositorios y se va moviendo de a poco.",
    ],
    ctaSite: "",
    ctaContact: "Hablemos",
  },
  en: {
    back: "Back to portfolio",
    eyebrow: "Case study",
    title: "TuMatch / Orkezto CRM",
    tagline: "A white-label real-estate CRM that runs two brands and many offices from a single codebase.",
    metaLabels: { role: "Role", status: "Status", stack: "Stack", site: "Site" },
    meta: {
      role: "Repository owner · 400+ pull requests merged",
      status: "In production",
      stack: "Next.js 16, React, TypeScript, Supabase / PostgreSQL (RLS), Mercado Pago, Upstash, Sentry, Jest, Playwright",
      site: "",
    },
    contextTitle: "The problem",
    context: [
      "A network of real-estate brokers in Chile needs one place to source properties, serve buyers and tenants, publish to portals, close deals and calculate commissions. On top of that, the same product is sold under two brands (TuMatch and Orkezto) and to offices that want their own brand and their own portal.",
      "I own the repository: I review and approve changes, cut releases and handle urgent fixes. The system grew with the operation, so the decisions below are what let it keep growing without breaking.",
    ],
    decisionsTitle: "Six decisions that define the system",
    problemLabel: "Problem",
    decisionLabel: "Decision",
    resultLabel: "Result",
    decisions: [
      {
        title: "One codebase, two brands and many offices",
        problem:
          "Maintaining one CRM per brand and another for each office with its own brand multiplies the work and lets versions drift apart.",
        decision:
          "A single application where the brand is resolved by domain and each office is an organization (tenant) with its own brand and portal. Permissions combine the user's role with their role inside the organization.",
        result:
          "Two products and the white-label model ship from the same repository. The team rule is to verify every change on both brands before calling it done.",
      },
      {
        title: "Data isolation lives in the database, not only in the app",
        problem:
          "With several offices in one database, a forgotten filter on a single screen is enough to show someone else's data.",
        decision:
          "Row-level security in PostgreSQL: more than 130 policies across the migrations, with dedicated migrations to isolate data by organization and to restrict anonymous access. On top of that, a middleware validates the session, blocks writes for read-only roles, and Redis rate limits apply.",
        result:
          "If a screen or endpoint fails to filter, the database still won't return another organization's data. The policies are tested alongside the rest of the code.",
      },
      {
        title: "Migrating from Google Sheets to PostgreSQL without stopping operations",
        problem:
          "The sales team worked on Google Sheets. Switching data sources in one go would have halted the operation.",
        decision:
          "A repository layer that hides where the data comes from: reads come from Supabase with caching, and writes go to Supabase and are projected back to the sheet with retries and a persistent queue. The sheet became an eventually consistent projection, not the source of truth.",
        result:
          "The data source changed underneath the screens with no cut-over date. Failed projections are logged and retried, and never block the user's response.",
      },
      {
        title: "From a person-centric funnel to a property-centric one",
        problem:
          "A buyer can be negotiating two properties in different states, and a seller can have three listed. With one state per person, each card had to land in a single column.",
        decision:
          "A dedicated entity, the deal: one operation on one property between two parties, with its own state. A person shows up in as many columns as their deals have distinct stages. With competing offers, a reservation puts the others on hold, signing closes them, and if the reservation falls through they come back.",
        result:
          "The same deal is visible from both funnels, so there is no buyer/seller mirror to maintain. I wrote the design with acceptance criteria first and only then implemented it.",
      },
      {
        title: "Publishing to portals from a single property record",
        problem:
          "Each portal wants its own format and each office publishes on different ones. Entering the same property several times is slow and produces data that doesn't match.",
        decision:
          "A property is entered once, and each organization gets its own public XML feed for the portals that accept one, with direct integrations for the rest. Per-portal descriptions are generated with AI from the same data.",
        result:
          "A change to the property record reaches every connected portal. Adding a portal means adding an adapter, not touching the data model.",
      },
      {
        title: "A workflow that protects production",
        problem:
          "With a small team and a live system, any change without clear criteria ends up as an emergency.",
        decision:
          "Every task starts from an issue, with numbered requirements and acceptance criteria. Those criteria drive the design, the tests and the review; tests are checked by deliberately breaking them to confirm they fail; and a security review runs when a change touches data, permissions or payments. Irreversible actions on production, like deactivating Mercado Pago plans, are written as scripts that only simulate by default and need an explicit flag to apply.",
        result:
          "The only human checkpoint is the step from development to production. Risky changes arrive with their dry run already reviewed.",
      },
    ],
    numbersTitle: "Repository numbers",
    numbers: [
      { value: "199", label: "database migrations" },
      { value: "479", label: "API endpoints" },
      { value: "10,000+", label: "automated tests across 800+ files" },
    ],
    numbersNote: "Measured in the repository on 12/14/2026, on the latest available commit (11/25/2026). Tests are an approximate count of it/test blocks.",
    screensTitle: "",
    screens: [],
    confidentialNote:
      "This is a live product with real customer data, so I don't show screenshots or client names. I can run a live demo with test data if you need it.",
    pendingTitle: "What's still pending",
    pending: [
      "Several monorepo apps (public portal, corporate site, academy) and the shared packages are empty scaffolding for now: the code lives inside the CRM and will be split out when it needs to scale on its own.",
      "The Google Sheet still exists as a projection for the team that still works with it; the goal is to be able to switch it off.",
      "Some older code keeps the pre-repository-layer style and is being moved over gradually.",
    ],
    ctaSite: "",
    ctaContact: "Let's talk",
  },
};
