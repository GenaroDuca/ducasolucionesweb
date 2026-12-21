import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { FiArrowRight, FiMenu, FiX } from "react-icons/fi";
import NightMode from "./NightMode";
import ChangeLanguage from "./ChangeLanguage";

const Header = () => {
  const { t } = useTranslation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: "#top", label: t("header.home") },
    { href: "#about", label: t("header.about") },
    { href: "#services", label: t("header.services") },
    { href: "#projects", label: t("header.projects") },
    { href: "#skills", label: t("header.stack") },
    { href: "#contact", label: t("header.contact") },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--border-color)] bg-[var(--nav-bg)] backdrop-blur-md">
      <div className="editorial-container h-[72px] flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <a
          href="#top"
          className="flex items-center gap-3 group shrink-0"
          onClick={() => setMobileOpen(false)}
        >
          <img
            src="/logo.PNG"
            alt="Duca Soluciones Web"
            className="h-9 w-9 object-contain shrink-0 transition-transform duration-200 group-hover:scale-[1.04]"
          />
          <span className="font-display font-semibold text-[15px] tracking-[-0.01em] text-[var(--text-primary)]">
            {t("header.portfolio")}
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-7">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13px] font-normal text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-2 h-9 px-4 text-[12px] font-medium tracking-[0.01em] btn-violet"
          >
            <span>{t("header.cta")}</span>
            <FiArrowRight size={13} />
          </a>

          <ChangeLanguage />
          <NightMode />

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="lg:hidden h-9 w-9 flex items-center justify-center border border-[var(--border-color)] text-[var(--text-primary)] hover:bg-[var(--surface-hover)] transition-colors cursor-pointer"
          >
            {mobileOpen ? <FiX size={16} /> : <FiMenu size={16} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[var(--border-color)] bg-[var(--bg-color)]">
          <nav className="editorial-container py-5 flex flex-col gap-1">
            {navItems.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between py-3 border-b border-[var(--border-color)] text-[14px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              >
                <span>{item.label}</span>
                <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                  0{idx + 1}
                </span>
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-4 inline-flex items-center justify-center gap-2 h-11 px-5 text-[13px] font-medium btn-violet"
            >
              <span>{t("header.cta")}</span>
              <FiArrowRight size={14} />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
