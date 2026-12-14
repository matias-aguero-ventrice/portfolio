/* Contenido del caso de estudio de Numinap (ES / EN).
   Hechos tomados del repositorio (privado), revisados el 14/12/2026. Sin capturas, cifras de uso ni datos de usuarios. */
import type { CaseStudyContent } from "@/lib/misuper-case";

export const numinapCase: Record<"es" | "en", CaseStudyContent> = {
  es: {
    back: "Volver al portfolio",
    eyebrow: "Caso de estudio",
    title: "Numinap",
    tagline: "Una app de decisiones financieras personales que no inventa números: ni los de tu patrimonio ni los del asesor de IA.",
    illustrates: "Cómo lograr que un producto financiero y su IA sean confiables: sin inventar datos y con límites claros.",
    ownership: "Producto del grupo. Mi parte: producto e IA, e integraciones con TuMatch y Propirent.",
    evidence: "Contrastado con el código del repositorio. Sin cifras de uso. No incluyo funciones que aún no están en producción.",
    reviewed: "Diciembre de 2026",
    metaLabels: { role: "Rol", status: "Estado", stack: "Stack", site: "Sitio" },
    meta: {
      role: "Producto e IA, e integraciones con TuMatch y Propirent",
      status: "En producción",
      stack: "Next.js 16, React 19, TypeScript, Supabase (PostgreSQL, Edge Functions), SwiftUI, Jetpack Compose, Claude, Mercado Pago",
      site: "",
    },
    contextTitle: "El problema",
    context: [
      "Mucha gente con ingresos sabe que podría ordenar mejor sus finanzas, pero no tiene claro qué hacer primero. Un tablero que solo muestra datos no ayuda a decidir, y en finanzas un número equivocado es peor que ninguno.",
      "Numinap junta el patrimonio (activos, pasivos, ingresos y gastos), un índice de salud financiera con recomendaciones, un asesor conversacional con IA y un marketplace de proveedores. Funciona en web, iOS y Android sobre el mismo backend. Mi parte es el producto y la IA, y las integraciones con el resto del ecosistema de Propital. Las decisiones de abajo giran alrededor de una regla: ante la duda, no mostrar un número que no se pueda respaldar.",
    ],
    decisionsTitle: "Seis decisiones que definen el producto",
    problemLabel: "Problema",
    decisionLabel: "Decisión",
    resultLabel: "Resultado",
    decisions: [
      {
        title: "Nunca inventar un tipo de cambio",
        problem:
          "Los usuarios cargan activos y deudas en distintas monedas, y el patrimonio, el índice y los gráficos necesitan un solo total.",
        decision:
          "La conversión triangula por dólares con cotizaciones de mercado. Si una moneda no tiene cotización, queda marcada como faltante y nunca se convierte con una tasa inventada. Las cotizaciones tienen un tiempo máximo de espera para no bloquear el tablero, y el cálculo mensual del servidor solo escribe a quienes tienen todo en su moneda base.",
        result:
          "El total que ves es el que se puede respaldar. Lo que falta se avisa, no se rellena.",
      },
      {
        title: "Un índice de salud financiera que no engaña con datos incompletos",
        problem:
          "Calcular un puntaje con información parcial da un número que parece una evaluación y no lo es. Además, el mismo cálculo corre en tres plataformas y tiene que dar igual en todas.",
        decision:
          "El índice se compone de seis pilares y solo cuenta cuando hay suficientes pilares con datos; si no, se muestra como no evaluable. Los pesos y umbrales viven en constantes únicas, con vectores de prueba fijos y pruebas de paridad que comparan el motor web con el móvil.",
        result:
          "Un resultado vacío se lee como vacío, no como un cero. Si el motor cambia en una plataforma, las pruebas lo detectan antes de que los resultados se separen.",
      },
      {
        title: "Un asesor con IA que puede crear y actualizar, pero no borrar",
        problem:
          "Un asistente conversacional que modifica datos financieros no debería poder destruirlos ni prometer rendimientos.",
        decision:
          "Sus herramientas solo crean y actualizan activos, deudas, ingresos, gastos y metas; no existe una herramienta de borrado y el asistente indica cómo hacerlo a mano. Pregunta cuando falta información, confirma cada acción, respeta la moneda y el glosario del país del usuario y no recomienda instrumentos que no existen allí. Lo que escribe el modelo se sanea antes de llegar a la base, y los errores del proveedor se reducen a un estado para no filtrar datos financieros.",
        result:
          "El asistente es útil sin tener poder de destrucción. Los límites están en el código, no solo en el texto del prompt.",
      },
      {
        title: "El informe mensual: la IA redacta, las cifras no son suyas",
        problem:
          "Un modelo de lenguaje puede inventar cifras en un informe financiero, y un fallo del proveedor no debería dejar sin informe a un usuario Premium.",
        decision:
          "El prompt recibe los hechos ya formateados y la instrucción de usar solo esas cifras, copiadas tal cual, sin calcular ni aproximar. La respuesta se valida en su forma y, ante cualquier falla, el sistema cae a una narrativa determinista armada con textos propios.",
        result:
          "La corrida nunca se corta por el modelo, y queda registrado si cada informe salió del modelo o del respaldo.",
      },
      {
        title: "Recibir el flujo de caja de Propirent sin duplicar ni perder datos",
        problem:
          "El alquiler de una propiedad administrada vive en Propirent, pero el propietario quiere verlo reflejado en su patrimonio en Numinap. Los eventos entre sistemas se reenvían, llegan fuera de orden y a veces se corrigen.",
        decision:
          "Un receptor servidor a servidor autenticado con clave, con idempotencia por evento: reenviar el mismo evento responde que ya existía y no tiene efectos. Cada período de flujo de caja se aplica en una sola transacción de base de datos, con una guarda para ignorar eventos viejos y soporte para retractaciones.",
        result:
          "El flujo de caja de las propiedades administradas se refleja solo en el patrimonio del propietario, y un reenvío o un evento tardío no ensucian los datos.",
      },
      {
        title: "Pasar un interés al CRM sin duplicar contactos",
        problem:
          "Cuando alguien pide hablar con el equipo de ventas de un proyecto, esa señal tiene que llegar al ejecutivo correcto, aunque la persona ya existiera como contacto.",
        decision:
          "La solicitud llega al CRM de Propital con un canal y una clave dedicados: si el contacto existe se actualiza en lugar de duplicarse, se registra el evento de interés y se avisa al broker. Del lado de la base, las tablas expuestas llevan seguridad por fila, triggers que fuerzan las columnas que el usuario no debe falsear y scripts de verificación que terminan en una excepción deliberada para confirmar que el cambio hace lo esperado.",
        result:
          "Un interés cae en el CRM como un contacto con su historial, no como una fila repetida. Las reglas de seguridad se prueban igual que el resto del código.",
      },
    ],
    numbersTitle: "",
    numbersNote: "",
    numbers: [],
    screensTitle: "",
    screens: [],
    diagram: {
      "title": "Cómo se calcula el índice de salud",
      "caption": "Ilustrativo: esquema simplificado, sin datos reales.",
      "steps": [
            {
                  "tag": "Entrada",
                  "title": "Lo que la persona cargó",
                  "note": "Ingresos, gastos, deudas y ahorros.",
                  "tone": "muted"
            },
            {
                  "tag": "Cálculo",
                  "title": "Cada pilar se mide por separado",
                  "note": "Seis pilares, cada uno con su propia regla.",
                  "tone": "accent"
            },
            {
                  "tag": "Control",
                  "title": "¿Hay datos suficientes?",
                  "note": "Si no, el pilar queda \"no evaluable\". Nunca se inventa un cero.",
                  "tone": "warn"
            },
            {
                  "tag": "Resultado",
                  "title": "Se combinan en un solo índice",
                  "note": "Solo con los pilares que se pudieron evaluar.",
                  "tone": "accent"
            },
            {
                  "tag": "Verificación",
                  "title": "Web y móvil dan el mismo número",
                  "note": "Pruebas de paridad entre plataformas.",
                  "tone": "ok"
            }
      ]
},
    confidentialNote:
      "Este es un producto en operación con datos financieros de personas reales, por eso no muestro capturas, cifras de uso ni datos de usuarios. Puedo hacer una demo en vivo con datos de prueba si lo necesitás.",
    pendingTitle: "",
    pending: [],
    ctaSite: "",
    ctaContact: "Hablemos",
  },
  en: {
    back: "Back to portfolio",
    eyebrow: "Case study",
    title: "Numinap",
    tagline: "A personal-finance decision app that never makes up numbers: not for your net worth, not for the AI advisor.",
    illustrates: "How to make a financial product and its AI trustworthy: no invented data and clear limits.",
    ownership: "A group product. My part: product and AI, and integrations with TuMatch and Propirent.",
    evidence: "Checked against the repository code. No usage figures. I leave out features that are not yet in production.",
    reviewed: "December 2026",
    metaLabels: { role: "Role", status: "Status", stack: "Stack", site: "Site" },
    meta: {
      role: "Product and AI, plus integrations with TuMatch and Propirent",
      status: "In production",
      stack: "Next.js 16, React 19, TypeScript, Supabase (PostgreSQL, Edge Functions), SwiftUI, Jetpack Compose, Claude, Mercado Pago",
      site: "",
    },
    contextTitle: "The problem",
    context: [
      "Many people with an income know they could manage their money better, but are not sure what to do first. A dashboard that only shows data does not help them decide, and in finance a wrong number is worse than no number.",
      "Numinap brings together net worth (assets, liabilities, income and expenses), a financial health index with recommendations, an AI conversational advisor and a marketplace of providers. It runs on web, iOS and Android on the same backend. My part is product and AI, and the integrations with the rest of the Propital ecosystem. The decisions below follow one rule: when in doubt, do not show a number that cannot be backed up.",
    ],
    decisionsTitle: "Six decisions that define the product",
    problemLabel: "Problem",
    decisionLabel: "Decision",
    resultLabel: "Result",
    decisions: [
      {
        title: "Never invent an exchange rate",
        problem:
          "Users enter assets and debts in different currencies, and net worth, the index and the charts need a single total.",
        decision:
          "Conversion goes through US dollars using market quotes. If a currency has no quote, it is flagged as missing and is never converted with an invented rate. Quotes have a maximum wait time so they never block the dashboard, and the monthly server job only writes for users whose items are all in their base currency.",
        result:
          "The total you see is one that can be backed up. What is missing is reported, not filled in.",
      },
      {
        title: "A financial health index that does not mislead with incomplete data",
        problem:
          "Computing a score from partial information produces a number that looks like an assessment and is not. On top of that, the same calculation runs on three platforms and must match on all of them.",
        decision:
          "The index has six pillars and only counts when enough pillars have data; otherwise it is shown as not assessable. Weights and thresholds live in single constants, with fixed test vectors and parity tests that compare the web engine against the mobile one.",
        result:
          "An empty result reads as empty, not as a zero. If the engine changes on one platform, the tests catch it before results drift apart.",
      },
      {
        title: "An AI advisor that can create and update, but never delete",
        problem:
          "A conversational assistant that edits financial data should not be able to destroy it or promise returns.",
        decision:
          "Its tools can only create and update assets, debts, income, expenses and goals; there is no delete tool, and the assistant tells the user how to do it by hand. It asks when information is missing, confirms every action, respects the user's currency and country glossary and does not recommend instruments that do not exist there. What the model writes is sanitized before it reaches the database, and provider errors are reduced to a status so financial data does not leak.",
        result:
          "The assistant is useful without any power to destroy. The limits live in the code, not only in the prompt text.",
      },
      {
        title: "The monthly report: the AI writes, the figures are not its own",
        problem:
          "A language model can invent figures in a financial report, and a provider outage should not leave a Premium user without a report.",
        decision:
          "The prompt receives the facts already formatted and the instruction to use only those figures, copied as they are, without calculating or approximating. The response is validated for shape and, on any failure, the system falls back to a deterministic narrative built from its own texts.",
        result:
          "The run never stops because of the model, and each report records whether it came from the model or the fallback.",
      },
      {
        title: "Receiving Propirent's cash flow without duplicating or losing data",
        problem:
          "The rent of a managed property lives in Propirent, but the owner wants it reflected in their net worth in Numinap. Events between systems get resent, arrive out of order and are sometimes corrected.",
        decision:
          "A server-to-server receiver authenticated with a key and idempotent by event: resending the same event answers that it already existed and has no effect. Each cash-flow period is applied in a single database transaction, with a guard that ignores stale events and support for retractions.",
        result:
          "The cash flow of managed properties flows into the owner's net worth on its own, and a resend or a late event does not corrupt the data.",
      },
      {
        title: "Passing an interest to the CRM without duplicating contacts",
        problem:
          "When someone asks to talk to a project's sales team, that signal has to reach the right executive, even if the person already existed as a contact.",
        decision:
          "The request reaches Propital's CRM through a dedicated channel and key: if the contact exists it is updated instead of duplicated, the interest event is recorded and the broker is notified. On the database side, exposed tables use row-level security, triggers force the columns a user must not fake, and verification scripts end in a deliberate exception to confirm the change does what it should.",
        result:
          "An interest lands in the CRM as a contact with its history, not as a duplicated row. Security rules are tested like the rest of the code.",
      },
    ],
    numbersTitle: "",
    numbersNote: "",
    numbers: [],
    screensTitle: "",
    screens: [],
    diagram: {
      "title": "How the health index is calculated",
      "caption": "Illustrative: simplified diagram, no real data.",
      "steps": [
            {
                  "tag": "Input",
                  "title": "What the person entered",
                  "note": "Income, expenses, debts and savings.",
                  "tone": "muted"
            },
            {
                  "tag": "Calculation",
                  "title": "Each pillar is measured separately",
                  "note": "Six pillars, each with its own rule.",
                  "tone": "accent"
            },
            {
                  "tag": "Check",
                  "title": "Is there enough data?",
                  "note": "If not, the pillar is \"not evaluable\". A zero is never invented.",
                  "tone": "warn"
            },
            {
                  "tag": "Result",
                  "title": "Combined into a single index",
                  "note": "Only from the pillars that could be evaluated.",
                  "tone": "accent"
            },
            {
                  "tag": "Verification",
                  "title": "Web and mobile give the same number",
                  "note": "Parity tests across platforms.",
                  "tone": "ok"
            }
      ]
},
    confidentialNote:
      "This is a live product with the financial data of real people, so I do not show screenshots, usage figures or user data. I can give a live demo with test data if you need one.",
    pendingTitle: "",
    pending: [],
    ctaSite: "",
    ctaContact: "Let's talk",
  },
};
