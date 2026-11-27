import { createContext, useContext, useEffect, useState } from "react";
import { dictionary } from "./dictionary";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => localStorage.getItem("use-in-er-language") || "ar");

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    localStorage.setItem("use-in-er-language", language);
  }, [language]);

  const toggleLanguage = () => setLanguage((current) => (current === "ar" ? "en" : "ar"));
  const t = (key) => dictionary[language][key] || key;

  return <LanguageContext.Provider value={{ language, toggleLanguage, t }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}
