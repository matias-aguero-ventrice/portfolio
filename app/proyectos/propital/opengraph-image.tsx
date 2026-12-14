import { caseOgImage, ogSize } from "@/lib/case-og";
import { propitalCase } from "@/lib/propital-case";

export const alt = "Caso de estudio · Matías Agüero Ventrice";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return caseOgImage(propitalCase.es);
}
