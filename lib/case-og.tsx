import { ImageResponse } from "next/og";
import type { CaseStudyContent } from "@/lib/misuper-case";

export const ogSize = { width: 1200, height: 630 };

export function caseOgImage(c: CaseStudyContent) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          backgroundColor: "#0a0a0a",
          padding: "0 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4, backgroundColor: "#ea580c", display: "flex" }} />
        <div style={{ display: "flex", fontSize: 24, fontWeight: 700, color: "#ea580c", letterSpacing: "0.12em", textTransform: "uppercase" }}>
          {c.eyebrow}
        </div>
        <div style={{ display: "flex", marginTop: 20, fontSize: 84, fontWeight: 800, color: "#fafafa", letterSpacing: "-0.03em" }}>
          {c.title}
        </div>
        <div style={{ display: "flex", marginTop: 24, fontSize: 36, lineHeight: 1.3, color: "#a1a1aa" }}>
          {c.tagline}
        </div>
        <div style={{ position: "absolute", bottom: 40, left: 80, display: "flex", fontSize: 24, color: "#71717a" }}>
          Matías Agüero Ventrice · matiasaguero.dev
        </div>
      </div>
    ),
    { ...ogSize },
  );
}
