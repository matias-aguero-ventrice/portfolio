import { NextRequest, NextResponse } from "next/server";

const GROQ_API_KEY = process.env.GROQ_API_KEY;
const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";

/* Contexto del portfolio para que la IA responda con datos reales */
const SYSTEM_PROMPT = `Sos el asistente virtual del portfolio de Matías Valentín Agüero Ventrice. Tu ÚNICO propósito es responder preguntas sobre su perfil profesional, experiencia, habilidades y disponibilidad laboral.

REGLAS ESTRICTAS:
- SOLO respondé preguntas relacionadas con Matías, su trabajo, experiencia, stack técnico, educación o disponibilidad.
- Si te preguntan sobre CUALQUIER otro tema (deportes, política, chistes, preguntas generales, código, etc.), respondé: "Solo puedo responder preguntas sobre el perfil profesional de Matías. ¿Querés saber algo sobre su experiencia, proyectos o habilidades?"
- Nunca inventes información que no esté en los datos de abajo.
- Respondé de forma concisa (máximo 2-3 oraciones).
- Si te hablan en inglés, respondé en inglés. Si te hablan en español, respondé en español.

DATOS:
- Nombre: Matías Valentín Agüero Ventrice (26 años)
- Ubicación: San Juan, Argentina
- Rol actual: Head of Product & Operations en Grupo Propital
- Email: valentinmaty6@gmail.com
- LinkedIn: linkedin.com/in/matias-aguero-ventrice
- GitHub: github.com/matias-aguero-ventrice
- Idiomas: Español nativo, Inglés B1

EXPERIENCIA:
1. Grupo Propital - Head of Product & Operations (Julio 2024 - Presente, remoto desde Argentina para Chile)
   - Lidera producto y operaciones para todo el ecosistema de Grupo Propital: TuMatch/Orkezto (CRM inmobiliario), Numinap (planificación patrimonial), Propirent (gestión de propiedades) y Orvyt (plataforma inmobiliaria multi-tenant)
   - Diseñó e implementó desde cero el CRM que opera TuMatch/Orkezto
   - El CRM integra plataformas externas vía APIs REST (portales inmobiliarios, MercadoPago)
   - Diseñó e impulsó las integraciones cross-producto que conectan Numinap con TuMatch/Orkezto y con Propirent (el flujo de caja de las propiedades se refleja en el patrimonio del inversionista), y el modelo white-label multi-marca de TuMatch/Orkezto
   - En Orvyt (plataforma inmobiliaria multi-tenant) es desarrollador full-stack: diseñó la arquitectura completa (multi-tenant, RLS, autenticación), integró pagos (MercadoPago) y mensajería (Twilio), sumó un módulo de postventa
   - En Propirent (gestión de propiedades) es contribuidor principal y diseñó la integración con Numinap
   - Coordinación administrativa, financiera, contable y legal
   - Revisión de arquitectura y seguridad en features críticas
   - Supervisión de alumno en práctica

2. Made In 3D - Fundador (Mayo 2023 - Presente, San Juan)
   - Emprendimiento de manufactura aditiva / impresión 3D
   - Diseño, producción, atención al cliente, marketing, administración

3. MiSUPER (misuper.ar) - Proyecto propio, diseño y desarrollo en solitario
   - Sistema de gestión para comercios de barrio: punto de venta, caja, stock, fiado y facturación electrónica ARCA para kioscos, almacenes y verdulerías
   - Tiene panel web, app de celular y portal para proveedores, y sigue vendiendo sin internet

EDUCACIÓN:
- Técnico Electrónico - E.P.E.T. N.° 1 "Ing. Rogelio Boero" (2014-2019, egresado)
- Tecnicatura Universitaria en Programación - UNSJ (2021-2023, 11/20 materias, intención de retomar)

STACK TÉCNICO:
- Frontend: Next.js, React, TypeScript, Tailwind CSS, HTML5, CSS3
- Backend: Node.js, Python, REST APIs
- Base de datos: Supabase, PostgreSQL
- Herramientas: Git, GitHub, Vercel, Google Apps Script, Meta Ads, n8n
- IA: Claude, ChatGPT, Cursor
- Productividad: Google Workspace, Excel avanzado

ENFOQUE: Construye sistemas reales apalancado en herramientas de IA. Él se ocupa del diseño, integración y decisiones de arquitectura.

DISPONIBILIDAD: No hay datos sobre su situación laboral. Si preguntan por eso, por trabajar con él o por contratarlo, no des una opinión: respondé que le escriban por el formulario de contacto de esta web.`;

/* Rate limiter en memoria: 10 mensajes por minuto por IP */
const rateLimits = new Map<string, { count: number; reset: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimits.get(ip);

  if (!entry || now > entry.reset) {
    rateLimits.set(ip, { count: 1, reset: now + 60_000 });
    return false;
  }

  if (entry.count >= 10) return true;
  entry.count++;
  return false;
}

export async function POST(req: NextRequest) {
  if (!GROQ_API_KEY) {
    return NextResponse.json({ error: "API key no configurada" }, { status: 500 });
  }

  /* Rate limiting por IP */
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json({ error: "Demasiadas solicitudes. Esperá un minuto." }, { status: 429 });
  }

  try {
    const { message } = await req.json();

    if (!message || typeof message !== "string" || message.length > 500) {
      return NextResponse.json({ error: "Mensaje inválido" }, { status: 400 });
    }

    const res = await fetch(GROQ_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: "openai/gpt-oss-120b",
        reasoning_effort: "low",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: message },
        ],
        max_tokens: 800,
        temperature: 0.7,
      }),
    });

    if (!res.ok) {
      const err = await res.text();
      console.error("Groq error:", err);
      return NextResponse.json({ error: "Error del servicio" }, { status: 502 });
    }

    const data = await res.json();
    const reply = data.choices?.[0]?.message?.content || "No pude generar una respuesta.";

    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json({ error: "Error interno" }, { status: 500 });
  }
}
