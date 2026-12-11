"use client";

import { createContext, useContext, useState, useEffect } from "react";

const LanguageContext = createContext({
  lang: "ar",
  isRtl: true,
  toggleLang: () => {},
});

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("ar");

  useEffect(() => {
    const saved = window.localStorage.getItem("alqimma_lang");
    if (saved === "ar" || saved === "en") {
      setLang(saved);
    }
  }, []);

  const isRtl = lang === "ar";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? "rtl" : "ltr";
    window.localStorage.setItem("alqimma_lang", lang);
  }, [lang, isRtl]);

  const toggleLang = () => setLang((prev) => (prev === "ar" ? "en" : "ar"));

  return (
    <LanguageContext.Provider value={{ lang, isRtl, toggleLang }}>
      <div dir={isRtl ? "rtl" : "ltr"} className="min-h-screen flex flex-col">
        {children}
      </div>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
