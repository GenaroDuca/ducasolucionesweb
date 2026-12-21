import React from "react";
import { useTranslation } from "react-i18next";
import About from "./About";

const FullAbout = () => {
  const { t } = useTranslation();

  return (
    <section
      id="about"
      className="scroll-mt-[88px] w-full py-20 md:py-28 border-t border-[var(--border-color)]"
    >
      <div className="editorial-container flex flex-col gap-12 text-left">
        {/* Section Header */}
        <div className="flex flex-col gap-5">
          <div className="flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
            <span>{t("about.eyebrow")}</span>
            <span>01</span>
          </div>

          <h2 className="font-display font-medium text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.04] tracking-[-0.035em] text-[var(--text-primary)] max-w-[760px]">
            {t("about.title")}
          </h2>

          <p className="text-[15px] md:text-[16px] leading-[1.7] text-[var(--text-secondary)] max-w-[700px]">
            {t("about.description")}
          </p>
        </div>

        <About />
      </div>
    </section>
  );
};

export default FullAbout;
