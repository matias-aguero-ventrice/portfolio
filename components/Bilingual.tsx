import type { ReactNode } from "react";
import { translations, type Translations } from "@/lib/translations";

/* Renderiza el mismo bloque en espanol e ingles dentro del servidor (sin JavaScript en el cliente).
   El idioma activo se elige con CSS segun html[data-lang] (lo fija I18nProvider). */
export function Bilingual({ children }: { children: (t: Translations) => ReactNode }) {
  return (
    <>
      <div data-l="es" className="contents">{children(translations.es)}</div>
      <div data-l="en" className="contents">{children(translations.en)}</div>
    </>
  );
}
