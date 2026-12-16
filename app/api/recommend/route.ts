import { NextRequest, NextResponse } from "next/server";
import { addPending } from "@/lib/recommendations-store";

const WEB3FORMS_KEY = process.env.WEB3FORMS_KEY;
const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/* Recibe una recomendacion y la envia por email para su revision. No publica nada. */
export async function POST(req: NextRequest) {
  if (!WEB3FORMS_KEY) return NextResponse.json({ success: false, error: "No configurado" }, { status: 500 });
  try {
    const b = await req.json();
    if (b.website) return NextResponse.json({ success: true }); // trampa para bots

    const name = clean(b.name, 120);
    const role = clean(b.role, 160);
    const relation = clean(b.relation, 80);
    const text = clean(b.text, 1500);
    const email = clean(b.email, 160);
    const linkedin = clean(b.linkedin, 200);
    if (!name || !role || text.length < 40 || b.consent !== true) {
      return NextResponse.json({ success: false, error: "Datos incompletos" }, { status: 400 });
    }
    if (linkedin && !/^https:\/\/([a-z0-9-]+\.)?linkedin\.com\//i.test(linkedin)) {
      return NextResponse.json({ success: false, error: "LinkedIn invalido" }, { status: 400 });
    }

    const message = [
      "NUEVA RECOMENDACION (pendiente de revision, NO publicada). Aprobala en https://www.matiasaguero.dev/admin/recomendaciones",
      "",
      `Nombre: ${name}`,
      `Cargo y empresa: ${role}`,
      `Relacion: ${relation || "-"}`,
      `Email: ${email || "-"}`,
      `LinkedIn: ${linkedin || "-"}`,
      "Autorizo publicar con nombre y cargo: SI",
      "",
      "Texto:",
      text,
    ].join("\n");

    // 1) se guarda como pendiente para el panel (si falla, igual se avisa por email)
    let stored = false;
    try {
      await addPending({ name, role, relation, text, email: email || undefined, linkedin: linkedin || undefined });
      stored = true;
    } catch {
      stored = false;
    }

    // 2) aviso por email (best effort: Web3Forms puede rechazar llamadas desde el servidor)
    let emailed = false;
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: "Nueva recomendación para tu portfolio",
          from_name: "Portfolio · Recomendaciones",
          name,
          ...(email ? { email } : {}),
          message,
        }),
      });
      const data = await res.json();
      emailed = !!data.success;
    } catch {
      emailed = false;
    }
    if (!stored && !emailed) {
      return NextResponse.json({ success: false, error: "Error interno" }, { status: 500 });
    }
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ success: false, error: "Error interno" }, { status: 500 });
  }
}
