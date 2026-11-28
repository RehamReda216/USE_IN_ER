import "./Navbar.css";
import { useState } from "react";
import { useLanguage } from "../../context/LanguageContext";
import { useTheme } from "../../context/ThemeContext";

export default function Navbar({ onGuide }) {
  const [open, setOpen] = useState(false);
  const { language, toggleLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="top" aria-label={t("menu")}>
      <a className="brand" href="#home">
        <span className="mark">UE</span>
        <span>
          <b>USE in ER</b>
          <small>
            {language === "ar"
              ? "د. عمرو جابر أبو القاسم"
              : "Dr. Amr Gaber Abu Al-Qasim"}
          </small>
        </span>
      </a>
      <div className={`links${open ? " open" : ""}`} id="links">
        <a href="#cases" onClick={() => setOpen(false)}>
          {t("cases")}
        </a>
        <button id="guideBtn" type="button" onClick={onGuide}>
          {t("guide")}
        </button>
        <a href="#workshop" onClick={() => setOpen(false)}>
          {t("workshopNav")}
        </a>
      </div>
      <div className="nav-r">
        <button type="button" className="lang" onClick={toggleLanguage}>
          {language === "ar" ? "عربي / EN" : "EN / عربي"}
        </button>
        <button
          type="button"
          className="lang"
          onClick={toggleTheme}
          aria-label={theme === "light" ? t("themeDark") : t("themeLight")}
        >
          {theme === "light" ? "☾" : "☀"}
        </button>
        <a className="btn btn-pri" href="#booking">
          {t("subscribe")}
        </a>
        <button
          className="burger"
          id="burger"
          aria-label={t("menu")}
          aria-expanded={open}
          aria-controls="links"
          type="button"
          onClick={() => setOpen((value) => !value)}
        >
          ☰
        </button>
      </div>
    </nav>
  );
}
