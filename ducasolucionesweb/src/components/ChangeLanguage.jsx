import React from "react";
import { useTranslation } from "react-i18next";

const ChangeLanguage = () => {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === "en" ? "es" : "en";
    i18n.changeLanguage(newLang);
  };

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label="Toggle language"
      title={i18n.language === "en" ? "Cambiar a Español" : "Switch to English"}
      className="h-9 px-2.5 flex items-center justify-center border border-[var(--border-color)] bg-transparent font-mono-tech text-[11px] font-medium tracking-[0.1em] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)] transition-colors duration-200 cursor-pointer"
    >
      {i18n.language === "en" ? "ES" : "EN"}
    </button>
  );
};

export default ChangeLanguage;
