"use client";

import { createContext, useCallback, useContext, useMemo, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { dictionary } from "../i18n/dictionary";

const STORAGE_KEY = "lang";
const LanguageContext = createContext(null);
const listeners = new Set();

const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
// <html lang> is the source of truth. The inline script in layout.js restores it
// from localStorage before first paint.
const getSnapshot = () => (document.documentElement.lang === "ar" ? "ar" : "en");
const getServerSnapshot = () => "en";

function applyLanguage(lang) {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Storage can be blocked; the choice then lasts for this visit only.
  }
  listeners.forEach((listener) => listener());
}

export function LanguageProvider({ children }) {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggleLang = useCallback(() => {
    const next = getSnapshot() === "en" ? "ar" : "en";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduced) return applyLanguage(next);
    document.startViewTransition(() => flushSync(() => applyLanguage(next)));
  }, []);

  const value = useMemo(
    () => ({ lang, dir: lang === "ar" ? "rtl" : "ltr", t: dictionary[lang], toggleLang }),
    [lang, toggleLang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside <LanguageProvider>");
  return context;
}
