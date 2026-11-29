"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Lang, T } from "./content";

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void; tr: (t: T) => string }>({
  lang: "en", setLang: () => {}, tr: (t) => t.en,
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, set] = useState<Lang>("en");
  useEffect(() => {
    try { if (localStorage.getItem("lang") === "ta") set("ta"); } catch {}
  }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const setLang = (l: Lang) => { set(l); try { localStorage.setItem("lang", l); } catch {} };
  return <Ctx.Provider value={{ lang, setLang, tr: (t) => t[lang] }}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx);
