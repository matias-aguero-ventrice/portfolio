/* Contenido del caso de estudio de Orvyt (ES / EN).
   Hechos tomados del repositorio (privado), revisados el 14/12/2026. Sin capturas, cifras de uso, precios ni datos de clientes. */
import type { CaseStudyContent } from "@/lib/misuper-case";

export const orvytCase: Record<"es" | "en", CaseStudyContent> = {
  es: {
    back: "Volver al portfolio",
    eyebrow: "Caso de estudio",
    title: "Orvyt",
    tagline: "Una plataforma inmobiliaria multi-tenant para Latinoamérica: inmobiliarias, brokers, inversionistas y proveedores en un mismo sistema.",
    illustrates: "Aislar los datos de cada cliente en la base y no solo en la interfaz, y cobrar sin confiar en el aviso de pago.",
    ownership: "Diseño de la arquitectura y desarrollo full-stack.",
    evidence: "Contrastado con el código del repositorio. Sin cifras de uso ni precios.",
    reviewed: "Diciembre de 2026",
    metaLabels: { role: "Rol", status: "Estado", stack: "Stack", site: "Sitio" },
    meta: {
      role: "Diseño de la arquitectura y desarrollo full-stack",
      status: "En producción",
      stack: "Next.js 15, React, TypeScript, Supabase (PostgreSQL, RLS), Zod, Inngest, Mercado Pago, Twilio, Claude, Sentry, PostHog, Vitest, Playwright",
      site: "",
    },
    contextTitle: "El problema",
    context: [
      "Una inmobiliaria o una desarrolladora maneja proyectos, stock, leads y reservas en planillas y herramientas sueltas. Vender a través de una red de brokers, sumar proveedores o cerrar contratos pasa en otros lugares, y cada uno guarda su propia versión de los datos.",
      "Orvyt los junta en un solo producto: CRM de leads con puntaje configurable, proyectos con stock y reservas que vencen solas, un cotizador público para el cliente final, una red de brokers con comisiones, contratos con firma electrónica, postventa, facturación del propio servicio y un asistente de WhatsApp con IA. Diseñé la arquitectura. La regla que ordena todo lo demás: la base de datos, y no solo la aplicación, decide quién ve qué.",
    ],
    decisionsTitle: "Seis decisiones que definen el sistema",
    problemLabel: "Problema",
    decisionLabel: "Decisión",
    resultLabel: "Resultado",
    decisions: [
      {
        title: "El aislamiento entre organizaciones vive en la base de datos",
        problem:
          "Las primeras versiones confiaban en lo que mandaba el cliente. Con muchas organizaciones en la misma base, alcanza con que una ruta se olvide de filtrar para mostrar datos ajenos.",
        decision:
          "Seguridad por fila en PostgreSQL, con funciones que leen la organización y el rol desde la sesión. Un hook de autenticación agrega la organización y el rol al token, y la organización activa se deriva siempre de la sesión, nunca del pedido. Después evolucionó a membresías muchos a muchos, para que brokers e inversionistas trabajen en varias organizaciones y cambien entre ellas.",
        result:
          "Si una ruta falla en filtrar, la base igual no entrega datos de otra organización.",
      },
      {
        title: "Una auditoría de seguridad y un endurecimiento sistemático",
        problem:
          "Un sistema que crece rápido acumula permisos de más. Había que cerrar la distancia entre lo que la aplicación permitía y lo que la base debía permitir.",
        decision:
          "Después de revisar el sistema, cerré lo que sobraba con migraciones dedicadas: triggers que protegen las columnas sensibles de cada fila, permisos mínimos para el acceso anónimo, rutas de búsqueda fijas en las funciones y eventos que solo puede crear el servidor.",
        result:
          "Los cambios quedaron como migraciones versionadas y revisables, no como ajustes manuales en producción.",
      },
      {
        title: "Cobros por webhook sin confiar en lo que llega",
        problem:
          "Un webhook de pagos es público, se reintenta y se puede falsificar. Si activa una suscripción por un aviso falso, el dinero es real.",
        decision:
          "El sistema no confía en el cuerpo del aviso: vuelve a consultar el pago en Mercado Pago, toma la organización de una referencia fijada al crear el cobro y compara el monto contra el plan antes de activar nada. La idempotencia es por proveedor y número de pago, con un índice único, y un error inesperado responde con un fallo para que el proveedor reintente.",
        result:
          "Un aviso duplicado o falso no activa ni cobra dos veces. Si el monto no coincide, el pago queda registrado para revisión manual.",
      },
      {
        title: "Un asistente de WhatsApp con IA que no es un agujero",
        problem:
          "Un endpoint público que gasta tokens de IA, crea leads y manda mensajes es un blanco fácil si no se lo cuida.",
        decision:
          "El webhook valida la firma de Twilio y, en producción, rechaza todo si falta el secreto. La organización se resuelve por el número de destino, la conversación persiste por contacto y el historial se recorta. Las herramientas del asistente (buscar proyectos y unidades, cotizar, capturar leads) trabajan sobre los datos de esa organización, y el endpoint nunca responde con error para evitar bucles de reintento.",
        result:
          "El asistente atiende con datos reales del proyecto y no se puede usar para gastar tokens ajenos ni para consultar otra organización.",
      },
      {
        title: "Efectos secundarios fuera del pedido, con reintentos",
        problem:
          "Mandar un email, un WhatsApp o pedir una firma dentro del mismo pedido que el usuario espera hace que cualquier proveedor caído rompa la pantalla.",
        decision:
          "Un patrón de bandeja de salida: los eventos se guardan en una tabla y un consumidor los procesa al menos una vez, con lotes, reintentos con espera creciente y una cola de errores permanentes. Las integraciones siguen un esquema de puertos y adaptadores, y en producción un adaptador sin configurar avisa que no está configurado en vez de simular un éxito.",
        result:
          "Un proveedor caído demora un envío pero no rompe la operación, y nada finge haberse enviado.",
      },
      {
        title: "Las migraciones son la fuente de verdad, y se prueban",
        problem:
          "El esquema original se había creado a mano fuera del repositorio, así que lo que corría en producción y lo que decía el código empezaban a separarse.",
        decision:
          "Reconstruí una migración base desde el catálogo de producción y puse en CI una verificación que levanta una base PostgreSQL limpia y aplica todas las migraciones en orden. Otros chequeos revisan nombres, idempotencia y seguridad por fila en cada cambio, y las migraciones se aplican a producción desde la rama principal.",
        result:
          "Cualquiera puede reconstruir el esquema desde cero, y una migración rota se detecta antes de llegar a producción.",
      },
    ],
    numbersTitle: "",
    numbersNote: "",
    numbers: [],
    screensTitle: "",
    screens: [],
    diagram: {
      "title": "Qué pasa cuando llega un pago",
      "caption": "Ilustrativo: esquema simplificado, sin datos reales.",
      "steps": [
            {
                  "tag": "Entrada",
                  "title": "Mercado Pago avisa de un pago",
                  "note": "El aviso solo trae un identificador. No se confía en lo que dice.",
                  "tone": "muted"
            },
            {
                  "tag": "Verificación",
                  "title": "Orvyt consulta el pago directamente",
                  "note": "Se vuelve a pedir el dato a Mercado Pago.",
                  "tone": "accent"
            },
            {
                  "tag": "Control",
                  "title": "¿Este pago ya se procesó?",
                  "note": "Misma clave de proveedor y pago: si ya está, no se hace nada.",
                  "tone": "warn"
            },
            {
                  "tag": "Control",
                  "title": "¿El monto coincide con el plan?",
                  "note": "Si no coincide, se rechaza y queda registro.",
                  "tone": "warn"
            },
            {
                  "tag": "Resultado",
                  "title": "Se activa el plan en la base de datos",
                  "note": "Una sola operación: o se guarda todo o nada.",
                  "tone": "ok"
            }
      ]
},
    confidentialNote:
      "Este es un producto en operación, por eso no muestro capturas, precios, cifras de uso ni nombres de clientes. Puedo hacer una demo en vivo con datos de prueba si lo necesitás.",
    pendingTitle: "",
    pending: [],
    ctaSite: "",
    ctaContact: "Hablemos",
  },
  en: {
    back: "Back to portfolio",
    eyebrow: "Case study",
    title: "Orvyt",
    tagline: "A multi-tenant real-estate platform for Latin America: developers, brokers, investors and providers in one system.",
    illustrates: "Isolating each customer's data in the database, not only in the interface, and charging without trusting the payment notice.",
    ownership: "Architecture design and full-stack development.",
    evidence: "Checked against the repository code. No usage figures or prices.",
    reviewed: "December 2026",
    metaLabels: { role: "Role", status: "Status", stack: "Stack", site: "Site" },
    meta: {
      role: "Architecture design and full-stack development",
      status: "In production",
      stack: "Next.js 15, React, TypeScript, Supabase (PostgreSQL, RLS), Zod, Inngest, Mercado Pago, Twilio, Claude, Sentry, PostHog, Vitest, Playwright",
      site: "",
    },
    contextTitle: "The problem",
    context: [
      "A real-estate agency or developer manages projects, stock, leads and reservations in spreadsheets and scattered tools. Selling through a network of brokers, adding providers or closing contracts happens elsewhere, and each place keeps its own version of the data.",
      "Orvyt brings them together in one product: a lead CRM with configurable scoring, projects with stock and reservations that expire on their own, a public quoting page for the end customer, a broker network with commissions, contracts with electronic signature, after-sales, billing for the service itself and a WhatsApp assistant with AI. I designed the architecture. One rule orders everything else: the database, not only the application, decides who sees what.",
    ],
    decisionsTitle: "Six decisions that define the system",
    problemLabel: "Problem",
    decisionLabel: "Decision",
    resultLabel: "Result",
    decisions: [
      {
        title: "Isolation between organizations lives in the database",
        problem:
          "The first versions trusted what the client sent. With many organizations in the same database, a single route that forgets to filter is enough to show someone else's data.",
        decision:
          "Row-level security in PostgreSQL, with functions that read the organization and role from the session. An authentication hook adds the organization and role to the token, and the active organization is always derived from the session, never from the request. It later evolved into many-to-many memberships, so brokers and investors can work across organizations and switch between them.",
        result:
          "If a route fails to filter, the database still will not hand over another organization's data.",
      },
      {
        title: "A security audit and a systematic hardening",
        problem:
          "A fast-growing system accumulates extra permissions. The gap between what the application allowed and what the database should allow had to be closed.",
        decision:
          "After reviewing the system, I closed what was left over with dedicated migrations: triggers that protect each row's sensitive columns, minimal permissions for anonymous access, fixed search paths in functions, and events that only the server can create.",
        result:
          "The changes are versioned, reviewable migrations, not manual tweaks in production.",
      },
      {
        title: "Payments by webhook without trusting what arrives",
        problem:
          "A payments webhook is public, gets retried and can be forged. If a fake notice activates a subscription, the money is real.",
        decision:
          "The system does not trust the body of the notice: it queries the payment again at Mercado Pago, takes the organization from a reference set when the charge was created and compares the amount against the plan before activating anything. Idempotency is by provider and payment number with a unique index, and an unexpected error answers with a failure so the provider retries.",
        result:
          "A duplicate or fake notice does not activate or charge twice. If the amount does not match, the payment is recorded for manual review.",
      },
      {
        title: "A WhatsApp AI assistant that is not a hole",
        problem:
          "A public endpoint that spends AI tokens, creates leads and sends messages is an easy target if it is not guarded.",
        decision:
          "The webhook validates Twilio's signature and, in production, rejects everything if the secret is missing. The organization is resolved from the destination number, the conversation persists per contact and the history is trimmed. The assistant's tools (search projects and units, quote, capture leads) work on that organization's data, and the endpoint never answers with an error, to avoid retry loops.",
        result:
          "The assistant answers with real project data and cannot be used to burn someone else's tokens or to query another organization.",
      },
      {
        title: "Side effects outside the request, with retries",
        problem:
          "Sending an email, a WhatsApp message or requesting a signature inside the same request the user is waiting on means any provider outage breaks the screen.",
        decision:
          "An outbox pattern: events are stored in a table and a consumer processes them at least once, in batches, with growing back-off retries and a queue for permanent errors. Integrations follow a ports-and-adapters scheme, and in production an unconfigured adapter says it is not configured instead of faking a success.",
        result:
          "A provider outage delays a message but does not break the operation, and nothing pretends to have been sent.",
      },
      {
        title: "Migrations are the source of truth, and they are tested",
        problem:
          "The original schema had been created by hand outside the repository, so what ran in production and what the code said started to drift apart.",
        decision:
          "I rebuilt a baseline migration from the production catalog and added a CI check that starts a clean PostgreSQL database and applies every migration in order. Other checks review names, idempotency and row-level security on each change, and migrations are applied to production from the main branch.",
        result:
          "Anyone can rebuild the schema from scratch, and a broken migration is caught before it reaches production.",
      },
    ],
    numbersTitle: "",
    numbersNote: "",
    numbers: [],
    screensTitle: "",
    screens: [],
    diagram: {
      "title": "What happens when a payment arrives",
      "caption": "Illustrative: simplified diagram, no real data.",
      "steps": [
            {
                  "tag": "Input",
                  "title": "Mercado Pago notifies a payment",
                  "note": "The notice only carries an identifier. Its content is not trusted.",
                  "tone": "muted"
            },
            {
                  "tag": "Verification",
                  "title": "Orvyt queries the payment directly",
                  "note": "The data is requested again from Mercado Pago.",
                  "tone": "accent"
            },
            {
                  "tag": "Check",
                  "title": "Was this payment already processed?",
                  "note": "Same provider and payment key: if it exists, nothing happens.",
                  "tone": "warn"
            },
            {
                  "tag": "Check",
                  "title": "Does the amount match the plan?",
                  "note": "If not, it is rejected and logged.",
                  "tone": "warn"
            },
            {
                  "tag": "Result",
                  "title": "The plan is activated in the database",
                  "note": "A single operation: everything is saved or nothing is.",
                  "tone": "ok"
            }
      ]
},
    confidentialNote:
      "This is a live product, so I do not show screenshots, prices, usage figures or customer names. I can give a live demo with test data if you need one.",
    pendingTitle: "",
    pending: [],
    ctaSite: "",
    ctaContact: "Let's talk",
  },
};
