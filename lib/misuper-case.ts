/* Contenido del caso de estudio de MiSUPER (ES / EN).
   Los datos salen del repositorio de MiSUPER, medidos el 13/12/2026. */

export type CaseDecision = {
  title: string;
  problem: string;
  decision: string;
  result: string;
};

export type CaseStudyContent = {
  back: string;
  eyebrow: string;
  title: string;
  tagline: string;
  meta: { role: string; status: string; stack: string; site: string };
  metaLabels: { role: string; status: string; stack: string; site: string };
  contextTitle: string;
  context: string[];
  decisionsTitle: string;
  problemLabel: string;
  decisionLabel: string;
  resultLabel: string;
  decisions: CaseDecision[];
  numbersTitle: string;
  numbersNote: string;
  numbers: { value: string; label: string }[];
  screensTitle: string;
  screens: { src: string; alt: string }[];
  confidentialNote?: string;
  pendingTitle: string;
  pending: string[];
  ctaSite: string;
  ctaContact: string;
};

const screens = (alts: string[]) =>
  ["inicio", "pos", "caja", "inventario", "proveedor-pedidos", "proveedor-whatsapp", "tienda"].map((name, i) => ({
    src: `/misuper/${name}.webp`,
    alt: alts[i],
  }));

export const misuperCase: Record<"es" | "en", CaseStudyContent> = {
  es: {
    back: "Volver al portfolio",
    eyebrow: "Caso de estudio",
    title: "MiSUPER",
    tagline: "Un sistema de gestión para comercios de barrio que sigue vendiendo cuando se corta internet.",
    metaLabels: { role: "Rol", status: "Estado", stack: "Stack", site: "Sitio" },
    meta: {
      role: "Diseño y desarrollo en solitario",
      status: "En producción",
      stack: "Next.js, React Native / Expo, TypeScript, Supabase / PostgreSQL, Mercado Pago, ARCA, Playwright",
      site: "misuper.ar",
    },
    contextTitle: "El problema",
    context: [
      "Un kiosco, un almacén o una verdulería vende todo el día con una conexión inestable, varios dispositivos en el mismo mostrador y plata en efectivo que tiene que cuadrar al cierre. Un error de unos pocos pesos o una venta cobrada dos veces es un problema real para quien la atiende.",
      "MiSUPER reúne punto de venta, caja, stock, fiado y facturación electrónica ARCA, con panel web, app de celular, portal para proveedores y una página de tienda para que los clientes pidan desde el celular. Lo diseñé y lo desarrollé yo solo, con foco en una regla: lo que pasa en la caja tiene que ser correcto aunque falle la red, el celular o la pantalla.",
    ],
    decisionsTitle: "Seis decisiones que definen el producto",
    problemLabel: "Problema",
    decisionLabel: "Decisión",
    resultLabel: "Resultado",
    decisions: [
      {
        title: "Cobrar en una sola operación",
        problem:
          "Cobrar un ticket de 10 productos eran 12 llamadas encadenadas a la base. Con 150 ms de latencia, casi dos segundos entre apretar «Cobrar» y ver el ticket. Y si se cortaba el wifi a mitad del proceso, quedaban unos productos descontados y otros no.",
        decision:
          "Una función transaccional en la base que guarda la venta, sus renglones, el stock y el fiado en una sola llamada.",
        result: "La venta se guarda completa o no se guarda, y el cobro pasa de doce viajes a uno.",
      },
      {
        title: "Una venta sin internet llega una sola vez",
        problem:
          "Las ventas hechas sin conexión se encolan y se reintentan. Si la venta se registraba pero la respuesta se perdía, el reintento la cobraba dos veces: doble descuento de stock y doble cargo al cliente en fiado.",
        decision:
          "Cada venta lleva una referencia generada en el dispositivo. La base la guarda con un índice único por negocio y, si llega repetida, devuelve la venta que ya existía sin escribir nada. Después apliqué la misma idea al cobro de fiados y al pago de deudas.",
        result: "Reintentar deja de ser peligroso, y por eso se puede reintentar de verdad.",
      },
      {
        title: "La plata deja de ser decimal flotante",
        problem:
          "En punto flotante, 0,1 + 0,2 no da 0,3. Un valor solo no se nota; lo que se nota es lo que se acumula: saldos de fiado que se leen, se suman y se vuelven a guardar durante meses, o un arqueo que nunca cierra por centavos.",
        decision:
          "Pasé las 46 columnas de dinero a NUMERIC(14,2), en lugar de seguir parchando cada caso con redondeos.",
        result: "La exactitud la garantiza el tipo de dato, no la disciplina de cada pantalla que toca plata.",
      },
      {
        title: "Sucursales sin tocar el aislamiento",
        problem:
          "La forma obvia de soportar varias sucursales era agregar una columna de sucursal en todas las tablas y en todas las políticas de seguridad. Es justo la parte más delicada del esquema, con datos ya en producción.",
        decision:
          "Cada sucursal es un negocio más, y un grupo las junta. Las políticas de aislamiento entre negocios quedaron exactamente como estaban.",
        result: "Multi-sucursal sin reescribir seguridad, y el stock queda por sucursal sin trabajo extra.",
      },
      {
        title: "Decide la base, no la pantalla",
        problem:
          "La dueña puede cerrar la caja desde el celular mientras el mostrador sigue vendiendo. Dos cajas pueden cargar productos a la vez y pasarse del tope del plan. Una pantalla vieja puede seguir instalada en un teléfono.",
        decision:
          "Las reglas viven en la base y se validan dentro de la misma transacción: el turno de caja se revalida al vender, los topes del plan usan un candado para que dos altas simultáneas no lo superen, y los permisos por rol se aplican en la base.",
        result: "Las reglas valen sin importar qué app, qué versión o qué dispositivo hace la llamada.",
      },
      {
        title: "Facturar en ARCA desde un servidor sin memoria",
        problem:
          "ARCA entrega un ticket de acceso que dura unas 12 horas y rechaza pedir otro mientras el anterior sigue vigente. En un servidor serverless cada request puede caer en otra instancia, así que la segunda factura del día fallaba.",
        decision:
          "Guardar el ticket por negocio y por entorno, de modo que cualquier instancia lo reutilice. Es una credencial, así que solo la lee el servidor.",
        result: "Facturación estable con comprobantes A, B y C, y nota de crédito automática al anular.",
      },
    ],
    numbersTitle: "En números",
    numbersNote: "Medido en el repositorio el 13/12/2026.",
    numbers: [
      { value: "+200", label: "migraciones de base de datos, hasta la versión 203" },
      { value: "+8.000", label: "pruebas automáticas (unitarias y de extremo a extremo)" },
      { value: "4", label: "superficies: app de celular, panel web, portal de proveedores y tienda pública" },
    ],
    screensTitle: "El producto",
    screens: screens([
      "Inicio: ventas del día frente a ayer, caja, stock bajo y lo que hay que hacer hoy",
      "Punto de venta: cobro rápido con escaneo y stock a la vista",
      "Caja: turno, gastos y corte en un solo lugar",
      "Inventario: stock, costos y márgenes por producto",
      "Portal del proveedor: pedidos de sus clientes",
      "Pedidos por WhatsApp interpretados automáticamente",
      "Mi tienda: la página del comercio para que le pidan desde el celular",
    ]),
    pendingTitle: "Lo que todavía no está resuelto",
    pending: [
      "El costo y el margen ya no se muestran en las pantallas del cajero, pero el dato sigue siendo legible desde la base: la seguridad por filas no filtra columnas, así que ocultarlo del todo requiere separar el costo en otra tabla o servir el catálogo por una vista.",
      "Las reglas de la base se probaron contra Postgres 16 con simulaciones de Supabase, pero no contra la base de producción real.",
      "Los tutoriales en video solo cubren el panel web; la app de celular todavía no tiene los suyos.",
    ],
    ctaSite: "Ver MiSUPER en vivo",
    ctaContact: "Hablemos",
  },
  en: {
    back: "Back to portfolio",
    eyebrow: "Case study",
    title: "MiSUPER",
    tagline: "A management system for neighborhood shops that keeps selling when the internet goes down.",
    metaLabels: { role: "Role", status: "Status", stack: "Stack", site: "Site" },
    meta: {
      role: "Solo design and development",
      status: "In production",
      stack: "Next.js, React Native / Expo, TypeScript, Supabase / PostgreSQL, Mercado Pago, ARCA, Playwright",
      site: "misuper.ar",
    },
    contextTitle: "The problem",
    context: [
      "A kiosk, grocery store or greengrocer sells all day on an unstable connection, with several devices at the same counter and cash that has to add up at closing. A few pesos off, or one sale charged twice, is a real problem for whoever runs the till.",
      "MiSUPER brings together point of sale, cash register, stock, store credit and ARCA electronic invoicing, with a web dashboard, a mobile app, a supplier portal and a store page so customers can order from their phone. I designed and built it alone, around one rule: what happens at the till has to be correct even if the network, the phone or the screen fails.",
    ],
    decisionsTitle: "Six decisions that define the product",
    problemLabel: "Problem",
    decisionLabel: "Decision",
    resultLabel: "Result",
    decisions: [
      {
        title: "Checkout in a single operation",
        problem:
          "Charging a 10-item ticket took 12 chained calls to the database. At 150 ms latency that is almost two seconds between pressing “Charge” and seeing the receipt. And if the wifi dropped midway, some items were deducted from stock and others weren't.",
        decision:
          "A transactional database function that saves the sale, its line items, the stock changes and the store credit in a single call.",
        result: "A sale is saved completely or not at all, and checkout goes from twelve round trips to one.",
      },
      {
        title: "An offline sale arrives exactly once",
        problem:
          "Sales made offline are queued and retried. If a sale was recorded but the response got lost, the retry charged it twice: double stock deduction and a double charge to the customer's credit.",
        decision:
          "Every sale carries a reference generated on the device. The database stores it with a unique index per business and, if it arrives again, returns the existing sale without writing anything. I later applied the same idea to collecting credit and paying debts.",
        result: "Retrying stops being dangerous, which is what makes retrying actually possible.",
      },
      {
        title: "Money stops being floating point",
        problem:
          "In floating point, 0.1 + 0.2 isn't 0.3. A single value goes unnoticed; what shows up is accumulation: credit balances read, added to and rewritten for months, or a cash count that never closes because of cents.",
        decision:
          "I moved all 46 money columns to NUMERIC(14,2) instead of patching each case with rounding.",
        result: "Accuracy comes from the data type, not from the discipline of every screen that touches money.",
      },
      {
        title: "Branches without touching isolation",
        problem:
          "The obvious way to support several branches was to add a branch column to every table and every security policy. That is exactly the most delicate part of the schema, with live data in production.",
        decision:
          "Each branch is just another business, and a group ties them together. The policies that isolate businesses stayed exactly as they were.",
        result: "Multi-branch support without rewriting security, with stock per branch for free.",
      },
      {
        title: "The database decides, not the screen",
        problem:
          "The owner can close the register from her phone while the counter keeps selling. Two registers can load products at once and exceed the plan limit. An old version of the app can still be installed on a phone.",
        decision:
          "Rules live in the database and are checked inside the same transaction: the cash shift is revalidated when selling, plan limits use a lock so two simultaneous sign-ups can't exceed them, and role permissions are enforced in the database.",
        result: "The rules hold regardless of which app, which version or which device makes the call.",
      },
      {
        title: "Invoicing with ARCA from a stateless server",
        problem:
          "ARCA issues an access ticket that lasts about 12 hours and refuses to issue another while the previous one is valid. On a serverless host each request can land on a different instance, so the second invoice of the day failed.",
        decision:
          "Store the ticket per business and per environment so any instance can reuse it. It is a credential, so only the server can read it.",
        result: "Stable invoicing with A, B and C receipts, and automatic credit notes on cancellation.",
      },
    ],
    numbersTitle: "By the numbers",
    numbersNote: "Measured in the repository on 2026-12-13.",
    numbers: [
      { value: "200+", label: "database migrations, up to version 203" },
      { value: "8,000+", label: "automated tests (unit and end-to-end)" },
      { value: "4", label: "surfaces: mobile app, web dashboard, supplier portal and public store" },
    ],
    screensTitle: "The product",
    screens: screens([
      "Home: today's sales vs. yesterday, cash register, low stock and today's to-dos",
      "Point of sale: fast checkout with scanning and live stock",
      "Cash register: shift, expenses and closing in one place",
      "Inventory: stock, costs and margins per product",
      "Supplier portal: orders from their customers",
      "WhatsApp orders interpreted automatically",
      "My store: the shop's own page so customers can order from their phone",
    ]),
    pendingTitle: "What is still unresolved",
    pending: [
      "Cost and margin are no longer shown on the cashier's screens, but the data is still readable from the database: row-level security doesn't filter columns, so hiding it completely means moving cost to a separate table or serving the catalog through a view.",
      "The database rules were tested against Postgres 16 with Supabase stand-ins, not against the real production database.",
      "The video tutorials only cover the web dashboard; the mobile app doesn't have its own yet.",
    ],
    ctaSite: "See MiSUPER live",
    ctaContact: "Let's talk",
  },
};
