import "./Navbar.css";
import { useState } from "react";
import { useLanguage } from "../../context/LanguageContext";
import { useTheme } from "../../context/ThemeContext";

export default function Navbar({ onGuide }) {
  const [open, setOpen] = useState(false);
  const { language, toggleLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  return (
    <nav
      className="sticky top-[calc(10px+env(safe-area-inset-top,0px))] z-[30] mx-auto mt-[10px] flex w-[calc(100%-24px)] max-w-[1136px] items-center justify-between gap-3 rounded-full border border-line bg-[color-mix(in_srgb,var(--surface)_92%,transparent)] p-[8px_12px_8px_16px] backdrop-blur-[12px]"
      aria-label={t("menu")}
    >
      <a className="flex items-center gap-[10px]" href="#home">
        <span className="grid h-[38px] w-[38px] place-items-center rounded-[12px] bg-teal text-[13px] font-bold text-lime shadow-[inset_0_-4px_0_var(--violet)]">
          UE
        </span>
        <span>
          <b className="block text-left font-['DM_Sans'] text-[17px] font-bold leading-[1.1] [direction:ltr]">
            USE in ER
          </b>
          <small className="block text-[11px] leading-[1.4] text-muted">
            {language === "ar"
              ? "د. عمرو جابر أبو القاسم"
              : "Dr. Amr Gaber Abu Al-Qasim"}
          </small>
        </span>
      </a>
      <div className={`flex gap-1${open ? " open" : ""} links`} id="links">
        <a
          className="cursor-pointer rounded-full border-0 bg-transparent px-[14px] py-2 text-[14px] font-medium text-ink hover:bg-[color-mix(in_srgb,var(--violet)_45%,var(--surface))]"
          href="#cases"
          onClick={() => setOpen(false)}
        >
          {t("cases")}
        </a>
        <button
          className="cursor-pointer rounded-full border-0 bg-transparent px-[14px] py-2 text-[14px] font-medium text-ink hover:bg-[color-mix(in_srgb,var(--violet)_45%,var(--surface))]"
          id="guideBtn"
          type="button"
          onClick={onGuide}
        >
          {t("guide")}
        </button>
        <a
          className="cursor-pointer rounded-full border-0 bg-transparent px-[14px] py-2 text-[14px] font-medium text-ink hover:bg-[color-mix(in_srgb,var(--violet)_45%,var(--surface))]"
          href="#workshop"
          onClick={() => setOpen(false)}
        >
          {t("workshopNav")}
        </a>
      </div>
      <div className="flex items-center gap-[10px] nav-r">
        <button
          type="button"
          className="rounded-full border border-line px-3 py-1.5 font-['DM_Sans'] text-[12px] font-bold text-muted"
          onClick={toggleLanguage}
        >
          {language === "ar" ? "عربي / EN" : "EN / عربي"}
        </button>
        <button
          type="button"
          className="rounded-full border border-line px-3 py-1.5 font-['DM_Sans'] text-[12px] font-bold text-muted"
          onClick={toggleTheme}
          aria-label={theme === "light" ? t("themeDark") : t("themeLight")}
        >
          {theme === "light" ? "☾" : "☀"}
        </button>
        <a className="btn btn-pri" href="#booking">
          {t("subscribe")}
        </a>
        <button
          className="hidden h-10 w-10 cursor-pointer rounded-[10px] border border-line bg-transparent text-[18px] text-ink"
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
