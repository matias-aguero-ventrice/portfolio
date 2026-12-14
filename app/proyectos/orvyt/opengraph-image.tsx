import { caseOgImage, ogSize } from "@/lib/case-og";
import { orvytCase } from "@/lib/orvyt-case";

export const alt = "Caso de estudio · Matías Agüero Ventrice";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return caseOgImage(orvytCase.es);
}
