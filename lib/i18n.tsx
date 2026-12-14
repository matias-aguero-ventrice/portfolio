"use client";

import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

import { translations, type Locale, type Translations } from "@/lib/translations";

export type { Locale };

type I18nContext = {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: Translations;
};

const I18nCtx = createContext<I18nContext>({
  locale: "es",
  setLocale: () => {},
  t: translations.es,
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("es");

  /* Leer idioma guardado en localStorage al montar */
  useEffect(() => {
    const saved = localStorage.getItem("locale") as Locale | null;
    if (saved === "en" || saved === "es") setLocaleState(saved);
  }, []);

  /* Las secciones renderizadas en el servidor eligen idioma con CSS (html[data-lang]) */
  useEffect(() => {
    document.documentElement.dataset.lang = locale;
  }, [locale]);

  const setLocale = (l: Locale) => {
    setLocaleState(l);
    localStorage.setItem("locale", l);
  };

  return (
    <I18nCtx.Provider value={{ locale, setLocale, t: translations[locale] }}>
      {children}
    </I18nCtx.Provider>
  );
}

export function useI18n() {
  return useContext(I18nCtx);
}
