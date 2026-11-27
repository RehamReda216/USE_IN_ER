import { useEffect, useRef } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { translateDom } from "../i18n/translateDom";

export default function StaticSection({ html }) {
  const ref = useRef(null);
  const { language } = useLanguage();

  useEffect(() => {
    if (ref.current) {
      ref.current.innerHTML = html;
      translateDom(ref.current, language);
    }
  }, [html, language]);

  return <div ref={ref} dangerouslySetInnerHTML={{ __html: html }} />;
}
