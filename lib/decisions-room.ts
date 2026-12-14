export type RoomOption = { label: string; verdict: string };
export type RoomScenario = {
  product: string;
  question: string;
  options: RoomOption[];
  /** indice de la opcion que el producto adopta */
  answer: number;
  why: string;
  href: string;
};
export type RoomContent = {
  title: string;
  intro: string;
  progress: (n: number, total: number) => string;
  pickHint: string;
  isIt: string;
  notIt: string;
  next: string;
  finish: string;
  seeCase: string;
  doneTitle: string;
  doneText: (hits: number, total: number) => string;
  restart: string;
  note: string;
  scenarios: RoomScenario[];
};

export const decisionsRoom: Record<"es" | "en", RoomContent> = {
  es: {
    title: "Sala de decisiones",
    intro: "Cuatro situaciones reales de producto. Elige qué harías y compara con lo que hace cada producto.",
    progress: (n, t) => `Situación ${n} de ${t}`,
    pickHint: "Elige una opción",
    isIt: "Es lo que hace el producto",
    notIt: "No es lo que hace el producto",
    next: "Siguiente situación",
    finish: "Ver resultado",
    seeCase: "Leer el caso completo",
    doneTitle: "Listo",
    doneText: (h, t) => `Coincidiste con el producto en ${h} de ${t}. No hay respuestas únicas: lo importante es entender qué se protege con cada una.`,
    restart: "Volver a empezar",
    note: "Situaciones simplificadas, sin datos reales.",
    scenarios: [
      {
        product: "Numinap",
        question: "La persona no cargó el tipo de cambio y la app debe mostrar su patrimonio en dólares. ¿Qué haces?",
        options: [
          { label: "Usar el último valor conocido, sin avisar", verdict: "Parece cómodo, pero muestra un número que nadie confirmó." },
          { label: "Consultar un tipo de cambio de referencia y mostrarlo", verdict: "Es más completo, pero sigue siendo un dato que la persona no eligió." },
          { label: "No calcular lo que depende de ese dato y decirlo claramente", verdict: "Se pierde un número, pero nunca se muestra uno inventado." },
        ],
        answer: 2,
        why: "En un producto financiero, un número inventado cuesta más confianza que un número ausente.",
        href: "/proyectos/numinap",
      },
      {
        product: "Orvyt",
        question: "Llega un aviso de pago del procesador. ¿Qué haces con él?",
        options: [
          { label: "Confiar en el monto del aviso y activar el plan", verdict: "Rápido, pero cualquiera podría enviar un aviso falso." },
          { label: "Volver a consultar el pago, revisar que no esté repetido y que el monto coincida con el plan", verdict: "Más pasos, pero cada pago se procesa una sola vez y con el monto correcto." },
          { label: "Dejar que una persona lo confirme a mano", verdict: "Es seguro, pero no escala y retrasa al cliente." },
        ],
        answer: 1,
        why: "El aviso solo sirve para saber que hay algo que revisar. El dato se pide de nuevo directamente al procesador.",
        href: "/proyectos/orvyt",
      },
      {
        product: "MiSUPER",
        question: "Un comercio vende sin internet. Al volver la conexión, ¿cómo evitas cobrar dos veces la misma venta?",
        options: [
          { label: "Bloquear las ventas mientras no haya conexión", verdict: "Evita el problema, pero el negocio deja de vender." },
          { label: "Que cada venta lleve una referencia única generada en el dispositivo y la base rechace repetidas", verdict: "El negocio sigue vendiendo y reenviar una venta es inofensivo." },
          { label: "Revisar a mano las ventas al reconectar", verdict: "Funciona con pocas ventas y se vuelve inmanejable con muchas." },
        ],
        answer: 1,
        why: "Si repetir una operación no cambia el resultado, no hace falta evitar que se repita.",
        href: "/proyectos/misuper",
      },
      {
        product: "Propital Codebase",
        question: "Un agente de IA va a ejecutar acciones en el repositorio. ¿Dónde pones la fricción?",
        options: [
          { label: "Pedir confirmación en cada acción", verdict: "Seguro, pero la gente termina aprobando sin leer." },
          { label: "Ninguna: confiar en el agente", verdict: "Rápido hasta el primer error que no se puede deshacer." },
          { label: "Solo en lo irreversible, y que lo demás fluya", verdict: "La confirmación pesa donde importa y se mantiene el ritmo." },
        ],
        answer: 2,
        why: "La fricción solo tiene valor cuando no hay vuelta atrás. En el resto, frena sin proteger.",
        href: "/proyectos/propital",
      },
    ],
  },
  en: {
    title: "Decision room",
    intro: "Four real product situations. Pick what you would do and compare it with what each product does.",
    progress: (n, t) => `Situation ${n} of ${t}`,
    pickHint: "Pick an option",
    isIt: "This is what the product does",
    notIt: "This is not what the product does",
    next: "Next situation",
    finish: "See result",
    seeCase: "Read the full case",
    doneTitle: "Done",
    doneText: (h, t) => `You matched the product in ${h} of ${t}. There are no single answers: what matters is understanding what each one protects.`,
    restart: "Start over",
    note: "Simplified situations, no real data.",
    scenarios: [
      {
        product: "Numinap",
        question: "The person has not entered the exchange rate and the app must show their net worth in dollars. What do you do?",
        options: [
          { label: "Use the last known value, without telling them", verdict: "Convenient, but it shows a number nobody confirmed." },
          { label: "Fetch a reference exchange rate and show it", verdict: "More complete, but still a value the person did not choose." },
          { label: "Do not calculate what depends on it, and say so clearly", verdict: "A number is lost, but an invented one is never shown." },
        ],
        answer: 2,
        why: "In a financial product, an invented number costs more trust than a missing one.",
        href: "/proyectos/numinap",
      },
      {
        product: "Orvyt",
        question: "A payment notice arrives from the processor. What do you do with it?",
        options: [
          { label: "Trust the amount in the notice and activate the plan", verdict: "Fast, but anyone could send a fake notice." },
          { label: "Query the payment again, check it is not a duplicate and that the amount matches the plan", verdict: "More steps, but each payment is processed once with the right amount." },
          { label: "Let a person confirm it by hand", verdict: "Safe, but it does not scale and delays the customer." },
        ],
        answer: 1,
        why: "The notice only says there is something to check. The data is requested again directly from the processor.",
        href: "/proyectos/orvyt",
      },
      {
        product: "MiSUPER",
        question: "A shop sells offline. When the connection returns, how do you avoid charging the same sale twice?",
        options: [
          { label: "Block sales while there is no connection", verdict: "Avoids the problem, but the shop stops selling." },
          { label: "Each sale carries a unique reference generated on the device and the database rejects repeats", verdict: "The shop keeps selling and resending a sale is harmless." },
          { label: "Review sales by hand on reconnection", verdict: "Works with few sales and becomes unmanageable with many." },
        ],
        answer: 1,
        why: "If repeating an operation does not change the result, you do not need to prevent the repeat.",
        href: "/proyectos/misuper",
      },
      {
        product: "Propital Codebase",
        question: "An AI agent is about to run actions in the repository. Where do you put the friction?",
        options: [
          { label: "Ask for confirmation on every action", verdict: "Safe, but people end up approving without reading." },
          { label: "None: trust the agent", verdict: "Fast until the first mistake that cannot be undone." },
          { label: "Only on what is irreversible, and let the rest flow", verdict: "Confirmation weighs where it matters and the pace is kept." },
        ],
        answer: 2,
        why: "Friction only has value when there is no way back. Elsewhere it slows things down without protecting anything.",
        href: "/proyectos/propital",
      },
    ],
  },
};
