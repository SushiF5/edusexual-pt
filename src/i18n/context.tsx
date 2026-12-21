"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useSyncExternalStore,
  ReactNode,
} from "react";
import { Locale, T, pt, loadTranslations } from "@/i18n/translations";

interface I18nContextValue {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: T;
}

const I18nContext = createContext<I18nContextValue>({
  locale: "pt",
  setLocale: () => {},
  t: pt,
});

const noopSubscribe = () => () => {};

function getClientLocaleSnapshot(): Locale {
  const saved = localStorage.getItem("edusexual-locale");
  if (saved === "pt" || saved === "en" || saved === "es") {
    return saved;
  }
  const lang = navigator.language.toLowerCase();
  if (lang.startsWith("es")) return "es";
  if (lang.startsWith("en")) return "en";
  return "pt";
}

function getServerLocaleSnapshot(): Locale {
  return "pt";
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const detectedLocale = useSyncExternalStore(
    noopSubscribe,
    getClientLocaleSnapshot,
    getServerLocaleSnapshot
  );
  const [overrideLocale, setOverrideLocale] = useState<Locale | null>(null);
  const [loadedTranslations, setLoadedTranslations] = useState<
    Partial<Record<Locale, T>>
  >({ pt });
  const locale = overrideLocale ?? detectedLocale;

  useEffect(() => {
    let cancelled = false;
    const langMap: Record<Locale, string> = {
      pt: "pt-PT",
      en: "en-GB",
      es: "es-ES",
    };
    document.documentElement.lang = langMap[locale] || "pt-PT";

    const result = loadTranslations(locale);
    if (result instanceof Promise) {
      result.then((dict) => {
        if (!cancelled) {
          setLoadedTranslations((prev) => ({ ...prev, [locale]: dict }));
        }
      });
    }
    return () => {
      cancelled = true;
    };
  }, [locale]);

  const setLocale = (l: Locale) => {
    setOverrideLocale(l);
    localStorage.setItem("edusexual-locale", l);
  };

  const t = locale === "pt" ? pt : (loadedTranslations[locale] ?? pt);

  return (
    <I18nContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}
