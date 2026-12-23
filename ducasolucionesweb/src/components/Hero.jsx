import React from "react";
import { useTranslation } from "react-i18next";
import { FiArrowRight } from "react-icons/fi";

const Hero = () => {
  const { t } = useTranslation();

  const statusRows = [
    {
      label: t("hero.meta_profile_label"),
      value: t("hero.meta_profile_value"),
    },
    {
      label: t("hero.meta_focus_label"),
      value: t("hero.meta_focus_value"),
    },
    {
      label: t("hero.meta_mode_label"),
      value: t("hero.meta_mode_value"),
    },
    {
      label: t("hero.meta_response_label"),
      value: t("hero.meta_response_value"),
    },
  ];

  return (
    <section
      id="top"
      className="relative w-full pt-14 pb-10 md:pt-24 md:pb-14 min-h-[calc(100vh-72px)] flex flex-col justify-between"
    >
      <div className="editorial-container flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-end">
          {/* Left Hero Copy */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)] mb-7">
              {t("hero.eyebrow")}
            </p>

            <h1 className="font-display font-medium text-[clamp(2.65rem,6.2vw,5.1rem)] leading-[0.98] tracking-[-0.045em] text-[var(--text-primary)] mb-8">
              <span className="block">{t("hero.title_line1")}</span>
              <span className="block">{t("hero.title_line2")}</span>
              <span className="block">
                {t("hero.title_line3")}
                <span
                  aria-hidden="true"
                  className="inline-block w-[0.14em] h-[0.14em] ml-[0.06em] align-baseline bg-[var(--text-muted)]"
                />
              </span>
            </h1>

            <p className="text-[15px] md:text-[17px] leading-[1.65] text-[var(--text-secondary)] max-w-[540px] mb-10">
              {t("hero.description")}
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 h-12 px-6 text-[13px] font-medium btn-violet"
              >
                <span>{t("hero.cta_primary")}</span>
                <FiArrowRight size={15} />
              </a>
              <a
                href="#projects"
                className="inline-flex items-center justify-center h-12 px-6 text-[13px] font-medium btn-outline"
              >
                {t("hero.cta_secondary")}
              </a>
            </div>
          </div>

          {/* Right Operational Status Card */}
          <div className="lg:col-span-5 w-full">
            <div className="border border-[var(--border-color)] bg-[var(--surface-1)] p-6 md:p-7 text-left">
              {/* Top Status Row */}
              {/* <div className="flex items-center justify-between gap-4 pb-5 border-b border-[var(--border-color)]">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                  {t("hero.status_label")}
                </span>
                <span className="inline-flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--status-lime)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--status-lime)] status-dot" />
                  {t("hero.status_available")}
                </span>
              </div> */}

              {/* Metadata Rows */}
              <div className="flex flex-col">
                {statusRows.map((row, index) => (
                  <div
                    key={row.label}
                    className={`py-4 flex flex-col gap-1.5 ${
                      index !== statusRows.length - 1
                        ? "border-b border-[var(--border-color)]"
                        : ""
                    }`}
                  >
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                      {row.label}
                    </span>
                    <span className="text-[13px] md:text-[14px] font-medium text-[var(--text-primary)] leading-snug">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Hero Metadata Bar */}
      <div className="editorial-container mt-16 md:mt-20">
        <div className="pt-5 border-t border-[var(--border-color)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
          <span>{t("hero.footer_left")}</span>
          <span>{t("hero.footer_right")}</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
