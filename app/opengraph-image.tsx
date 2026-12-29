import { ImageResponse } from "next/og";

export const alt = "Matías Agüero Ventrice — Desarrollador Full-Stack y Product Manager";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/* Pensada para verse bien en miniatura (WhatsApp, LinkedIn, Slack):
   texto grande y alto contraste. */
export default async function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          backgroundColor: "#0a0a0a",
          padding: "0 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 10, backgroundColor: "#ea580c", display: "flex" }} />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 300,
            height: 300,
            borderRadius: 56,
            backgroundColor: "#ea580c",
            color: "#0a0a0a",
            fontSize: 170,
            fontWeight: 800,
            letterSpacing: "-0.04em",
            flexShrink: 0,
          }}
        >
          MA
        </div>
        <div style={{ display: "flex", flexDirection: "column", marginLeft: 70, flex: 1 }}>
          <div style={{ display: "flex", fontSize: 96, fontWeight: 800, color: "#fafafa", letterSpacing: "-0.03em", lineHeight: 1.02 }}>
            Matías Agüero
          </div>
          <div style={{ display: "flex", marginTop: 26, fontSize: 46, fontWeight: 700, color: "#ea580c", lineHeight: 1.15 }}>
            Desarrollador Full-Stack y Product Manager
          </div>
          <div style={{ display: "flex", marginTop: 22, fontSize: 32, color: "#d4d4d8", lineHeight: 1.3 }}>
            Sistemas web y apps. Creador de MiSUPER
          </div>
          <div style={{ display: "flex", marginTop: 38, fontSize: 30, color: "#a1a1aa" }}>
            matiasaguero.dev
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
