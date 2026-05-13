"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { translations, type Locale, type Translations } from "@/lib/translations";

type Theme = "dark" | "light";

interface AppContextType {
  theme: Theme;
  locale: Locale;
  t: Translations;
  toggleTheme: () => void;
  setLocale: (l: Locale) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [locale, setLocaleState] = useState<Locale>("pt");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as Theme | null;
    const savedLocale = localStorage.getItem("locale") as Locale | null;
    if (savedTheme === "light" || savedTheme === "dark") setTheme(savedTheme);
    if (savedLocale === "pt" || savedLocale === "en") setLocaleState(savedLocale);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () =>
    setTheme((t) => (t === "dark" ? "light" : "dark"));

  const setLocale = (l: Locale) => {
    setLocaleState(l);
    localStorage.setItem("locale", l);
  };

  return (
    <AppContext.Provider
      value={{ theme, locale, t: translations[locale], toggleTheme, setLocale }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
